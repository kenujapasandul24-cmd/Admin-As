import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Publicly documented Free Fire Community Developer API endpoint
// Docs: https://developers.freefirecommunity.com/
const FREEFIRE_API_BASE_URL = 'https://developers.freefirecommunity.com/api/v1/info';
const FREEFIRE_USER_AGENT = 'AdminAsTopUpStore/1.0 (+https://adminastopup.lk)';
const UPSTREAM_TIMEOUT_MS = 8000;

const SUPPORTED_REGIONS = ['sg', 'ind', 'br'] as const;
type SupportedRegion = (typeof SUPPORTED_REGIONS)[number];

const REGION_SET = new Set<string>(SUPPORTED_REGIONS);

const DEFAULT_REGION: SupportedRegion = REGION_SET.has(
  (process.env.FREEFIRE_DEFAULT_REGION ?? '').trim().toLowerCase()
)
  ? ((process.env.FREEFIRE_DEFAULT_REGION ?? '').trim().toLowerCase() as SupportedRegion)
  : 'sg';

interface CachedPlayer {
  uid: string;
  nickname: string;
  region: string | null;
  level: number | null;
  verifiedAt: string;
  expiresAt: number;
}

const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const MAX_CACHE_ENTRIES = 500;
const playerCache = new Map<string, CachedPlayer>();

// Simple per-IP rolling rate limiter to protect the free-tier API quota
const RATE_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQ_PER_WINDOW = 10;
const ipBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  const timestamps = (ipBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);

  if (timestamps.length >= MAX_REQ_PER_WINDOW) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    ipBuckets.set(ip, timestamps);
    return { limited: true, retryAfterSec };
  }

  timestamps.push(now);
  ipBuckets.set(ip, timestamps);

  // Light cleanup to prevent unbounded growth
  if (ipBuckets.size > 1000) {
    for (const [key, list] of ipBuckets.entries()) {
      const fresh = list.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (fresh.length === 0) ipBuckets.delete(key);
      else ipBuckets.set(key, fresh);
    }
  }

  return { limited: false, retryAfterSec: 0 };
}

function getCachedPlayer(key: string): CachedPlayer | null {
  const entry = playerCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    playerCache.delete(key);
    return null;
  }
  return entry;
}

function setCachedPlayer(key: string, entry: CachedPlayer): void {
  if (playerCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = playerCache.keys().next().value;
    if (oldestKey) playerCache.delete(oldestKey);
  }
  playerCache.set(key, entry);
}

function getApiKey(): string | null {
  const raw = (process.env.FREEFIRE_API_KEY ?? '').trim();
  if (!raw || raw === 'MY_FREEFIRE_API_KEY') return null;
  return raw;
}

function parseOptionalNumber(val: unknown): number | null {
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  if (typeof val === 'string' && /^\d+$/.test(val.trim())) {
    const n = Number(val.trim());
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

function parseOptionalText(val: unknown, maxLen = 64): string | null {
  if (typeof val !== 'string') return null;
  const cleaned = val.trim().slice(0, maxLen);
  return cleaned.length > 0 ? cleaned : null;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  // Check whether the real Free Fire UID lookup API is configured on the server
  app.get('/api/freefire/status', (_req: Request, res: Response) => {
    const configured = Boolean(getApiKey());
    res.json({
      configured,
      provider: 'Free Fire Community API',
      defaultRegion: DEFAULT_REGION,
      supportedRegions: [
        { code: 'sg', label: 'SG (Singapore / Sri Lanka / South & SE Asia)' },
        { code: 'ind', label: 'IND (India)' },
        { code: 'br', label: 'BR (Brazil / NA / LATAM)' },
      ],
    });
  });

  // Secure server-side proxy for real Free Fire UID lookup
  app.get('/api/freefire/verify-uid', async (req: Request, res: Response) => {
    const apiKey = getApiKey();
    if (!apiKey) {
      res.status(503).json({
        success: false,
        code: 'API_NOT_CONFIGURED',
        error:
          'UID verification is currently disabled because FREEFIRE_API_KEY is not configured on the server.',
      });
      return;
    }

    const rawUid = typeof req.query.uid === 'string' ? req.query.uid.trim() : '';
    if (!rawUid || !/^\d{6,15}$/.test(rawUid)) {
      res.status(400).json({
        success: false,
        code: 'INVALID_UID',
        error: 'Enter a valid numeric Free Fire Player UID (6 to 15 digits).',
      });
      return;
    }

    const rawRegion =
      typeof req.query.region === 'string' && req.query.region.trim()
        ? req.query.region.trim().toLowerCase()
        : DEFAULT_REGION;

    if (!REGION_SET.has(rawRegion)) {
      res.status(400).json({
        success: false,
        code: 'UNSUPPORTED_REGION',
        error: 'Selected region is not supported. Choose SG, IND, or BR.',
      });
      return;
    }

    const region = rawRegion as SupportedRegion;
    const cacheKey = `${region}:${rawUid}`;

    const cached = getCachedPlayer(cacheKey);
    if (cached) {
      res.json({
        success: true,
        cached: true,
        player: {
          uid: cached.uid,
          nickname: cached.nickname,
          region: cached.region,
          level: cached.level,
          verifiedAt: cached.verifiedAt,
        },
      });
      return;
    }

    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const rate = isRateLimited(clientIp);
    if (rate.limited) {
      res.setHeader('Retry-After', String(rate.retryAfterSec));
      res.status(429).json({
        success: false,
        code: 'RATE_LIMITED',
        error: `Too many verification requests. Please wait ${rate.retryAfterSec} seconds and try again.`,
      });
      return;
    }

    const upstreamUrl = new URL(FREEFIRE_API_BASE_URL);
    upstreamUrl.searchParams.set('region', region);
    upstreamUrl.searchParams.set('uid', rawUid);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

    try {
      const upstreamRes = await fetch(upstreamUrl.toString(), {
        method: 'GET',
        headers: {
          'x-api-key': apiKey,
          'User-Agent': FREEFIRE_USER_AGENT,
          Accept: 'application/json',
        },
        signal: controller.signal,
      });

      if (upstreamRes.status === 404) {
        res.status(404).json({
          success: false,
          code: 'PLAYER_NOT_FOUND',
          error: `No Free Fire player found for UID ${rawUid} in the ${region.toUpperCase()} region. Double-check the UID and server region.`,
        });
        return;
      }

      if (upstreamRes.status === 429) {
        const retryAfter = upstreamRes.headers.get('retry-after');
        if (retryAfter) {
          res.setHeader('Retry-After', retryAfter);
        }
        res.status(429).json({
          success: false,
          code: 'RATE_LIMITED',
          error:
            'The Free Fire lookup API rate limit has been reached. Please wait a few minutes and try again.',
        });
        return;
      }

      if (upstreamRes.status === 401 || upstreamRes.status === 403) {
        res.status(502).json({
          success: false,
          code: 'API_AUTH_ERROR',
          error:
            'The Free Fire lookup API rejected server credentials. Please verify FREEFIRE_API_KEY configuration.',
        });
        return;
      }

      if (!upstreamRes.ok) {
        res.status(502).json({
          success: false,
          code: 'API_UNAVAILABLE',
          error:
            'The Free Fire lookup service is temporarily unavailable. Please try again shortly.',
        });
        return;
      }

      const payload = (await upstreamRes.json()) as {
        basicInfo?: {
          accountId?: string | number;
          nickname?: string;
          region?: string;
          level?: number | string;
        };
      };

      const basicInfo = payload?.basicInfo;
      const nickname = parseOptionalText(basicInfo?.nickname, 48);

      if (!basicInfo || !nickname) {
        res.status(404).json({
          success: false,
          code: 'PLAYER_NOT_FOUND',
          error: `No Free Fire player profile was returned for UID ${rawUid} in the ${region.toUpperCase()} region.`,
        });
        return;
      }

      const returnedUid =
        basicInfo.accountId !== undefined && /^\d+$/.test(String(basicInfo.accountId))
          ? String(basicInfo.accountId)
          : rawUid;
      const returnedRegion = parseOptionalText(basicInfo.region, 16) ?? region.toUpperCase();
      const returnedLevel = parseOptionalNumber(basicInfo.level);
      const verifiedAt = new Date().toISOString();

      const record: CachedPlayer = {
        uid: returnedUid,
        nickname,
        region: returnedRegion,
        level: returnedLevel,
        verifiedAt,
        expiresAt: Date.now() + CACHE_TTL_MS,
      };

      setCachedPlayer(cacheKey, record);

      res.json({
        success: true,
        cached: false,
        player: {
          uid: record.uid,
          nickname: record.nickname,
          region: record.region,
          level: record.level,
          verifiedAt: record.verifiedAt,
        },
      });
    } catch (err) {
      const error = err as { name?: string };
      if (error?.name === 'AbortError') {
        res.status(504).json({
          success: false,
          code: 'API_TIMEOUT',
          error:
            'The Free Fire lookup request timed out. Please try verifying again in a moment.',
        });
        return;
      }

      res.status(502).json({
        success: false,
        code: 'API_UNAVAILABLE',
        error:
          'Unable to reach the Free Fire lookup service right now. Please try again shortly.',
      });
    } finally {
      clearTimeout(timeoutId);
    }
  });

  // Unknown API route handler
  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ success: false, error: 'API route not found.' });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtml = path.join(distDir, 'index.html');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(indexHtml);
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ADMIN AS Top Up Store listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
