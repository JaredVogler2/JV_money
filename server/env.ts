import 'server-only';

type RunningMode = 'demo' | 'sandbox';

export interface AppConfig {
  readonly mode: RunningMode;
  readonly liveBankingEnabled: false;
  readonly origin: string;
  readonly sourceRepositoryUrl: string;
  readonly ownerUserId: string | null;
  readonly timeZone: string;
  readonly currency: 'USD';
  readonly aiMode: 'none';
}

type Environment = Readonly<Record<string, string | undefined>>;

const defaultSourceRepositoryUrl = 'https://github.com/JaredVogler2/JV_money';
const githubRepositoryPattern =
  /^https:\/\/github\.com\/[A-Za-z0-9][A-Za-z0-9-]*\/[A-Za-z0-9_.-]+\/?$/;

function validateSourceRepository(value: string): string {
  const url = value.replace(/\/$/, '');
  if (!githubRepositoryPattern.test(value) || /\/\.{1,2}$/.test(url)) {
    throw new Error(
      'APP_SOURCE_REPOSITORY must be an HTTPS GitHub repository URL.',
    );
  }
  return url;
}

function validateOrigin(value: string): string {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error('APP_ORIGIN must be a valid HTTP origin.');
  }

  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  const secureTransport =
    url.protocol === 'https:' || (url.protocol === 'http:' && loopback);
  if (
    !secureTransport ||
    (value !== url.origin && value !== url.origin + '/')
  ) {
    throw new Error(
      'APP_ORIGIN must be an HTTPS origin or a local HTTP origin.',
    );
  }
  return url.origin;
}

export function parseAppConfig(env: Environment): AppConfig {
  const mode = env.APP_MODE ?? 'demo';
  if (mode !== 'demo' && mode !== 'sandbox' && mode !== 'live') {
    throw new Error('APP_MODE must be demo, sandbox, or live.');
  }

  const liveFlag = env.LIVE_BANKING_ENABLED ?? 'false';
  if (liveFlag !== 'false' && liveFlag !== 'true') {
    throw new Error('LIVE_BANKING_ENABLED must be true or false.');
  }
  if (mode === 'live' || liveFlag === 'true') {
    throw new Error('Live configuration is unavailable in Phase 01.');
  }

  const timeZone = env.APP_TIME_ZONE ?? 'America/New_York';
  try {
    if (/^[+-]/.test(timeZone)) throw new RangeError();
    new Intl.DateTimeFormat('en-US', { timeZone });
  } catch {
    throw new Error('APP_TIME_ZONE must be a supported IANA time zone.');
  }

  const currency = env.APP_CURRENCY ?? 'USD';
  if (currency !== 'USD') throw new Error('APP_CURRENCY must be USD.');

  const aiMode = env.AI_MODE ?? 'none';
  if (aiMode !== 'none') throw new Error('AI_MODE must be none in Phase 01.');

  const ownerUserId = env.OWNER_USER_ID || null;
  if (ownerUserId && !/^[A-Za-z0-9_:-]{1,255}$/.test(ownerUserId)) {
    throw new Error('OWNER_USER_ID must be a single owner subject.');
  }

  return Object.freeze({
    mode,
    liveBankingEnabled: false,
    origin: validateOrigin(env.APP_ORIGIN ?? 'http://localhost:3000'),
    sourceRepositoryUrl: validateSourceRepository(
      env.APP_SOURCE_REPOSITORY ?? defaultSourceRepositoryUrl,
    ),
    ownerUserId,
    timeZone,
    currency,
    aiMode,
  });
}

export function readAppConfig(): AppConfig {
  return parseAppConfig(process.env);
}
