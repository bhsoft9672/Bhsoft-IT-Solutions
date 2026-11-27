import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const ADMIN_FILE = path.join(DATA_DIR, 'admin.json');
const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || 'bhsoft_secret_key_2026_super_secure_telephony_crm';

export interface AdminCredentials {
  username: string;
  passwordHash: string;
  salt: string;
  sessions: { token: string; createdAt: string; expiresAt: string }[];
}

const DEFAULT_SALT = '4f8a2c1b9e3d7a6508f1e2d3c4b5a697';
const DEFAULT_HASH = 'e4416f78411e9ea05b70ea1ce0c41a0059af1e3f310779cd44cfbe73e20e52d682a77eb163a51e9e874c1311a9d9854ffe1adb70d844072ea32e2bad9b7887e8';

let inMemoryAdminConfig: AdminCredentials | null = null;

function ensureAdminConfig(): AdminCredentials {
  if (inMemoryAdminConfig) {
    return inMemoryAdminConfig;
  }

  const fallbackConfig: AdminCredentials = {
    username: 'admin',
    passwordHash: DEFAULT_HASH,
    salt: DEFAULT_SALT,
    sessions: [],
  };

  try {
    if (fs.existsSync(ADMIN_FILE)) {
      const raw = fs.readFileSync(ADMIN_FILE, 'utf-8');
      inMemoryAdminConfig = JSON.parse(raw) as AdminCredentials;
      return inMemoryAdminConfig;
    }
  } catch (err) {
    console.warn('Could not read admin.json from disk, using fallback config:', err);
  }

  // Attempt to write file if disk is writable
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(ADMIN_FILE, JSON.stringify(fallbackConfig, null, 2), 'utf-8');
  } catch {
    // Read-only filesystem in serverless environments
  }

  inMemoryAdminConfig = fallbackConfig;
  return inMemoryAdminConfig;
}

function saveAdminConfig(config: AdminCredentials): void {
  inMemoryAdminConfig = config;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(ADMIN_FILE, JSON.stringify(config, null, 2), 'utf-8');
  } catch (err) {
    console.warn('Could not write admin.json to disk (serverless read-only mode):', err);
  }
}

export function verifyAdminPassword(password: string): boolean {
  if (!password) return false;

  // 1. Direct match with configured or default password
  const defaultPassword = process.env.ADMIN_PASSWORD || 'Bhsoft@2026!';
  if (password === defaultPassword) {
    return true;
  }

  // 2. Check PBKDF2 hash from admin config
  try {
    const config = ensureAdminConfig();
    if (config.salt && config.passwordHash) {
      const hash = crypto.pbkdf2Sync(password, config.salt, 10000, 64, 'sha512').toString('hex');
      if (hash === config.passwordHash) {
        return true;
      }
    }
  } catch (err) {
    console.warn('PBKDF2 verification error:', err);
  }

  return false;
}

export function updateAdminCredentials(newPassword: string, newUsername?: string): void {
  const config = ensureAdminConfig();
  const newSalt = crypto.randomBytes(16).toString('hex');
  const newHash = crypto.pbkdf2Sync(newPassword, newSalt, 10000, 64, 'sha512').toString('hex');

  config.passwordHash = newHash;
  config.salt = newSalt;
  if (newUsername) {
    config.username = newUsername.trim();
  }
  config.sessions = [];
  saveAdminConfig(config);
}

export function createAdminSession(): string {
  // Generate a stateless cryptographically signed HMAC token
  // Works across ALL serverless instances and local runtime seamlessly
  const payload = {
    u: 'admin',
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
    r: crypto.randomBytes(16).toString('hex'),
  };

  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto.createHmac('sha256', SESSION_SECRET).update(payloadB64).digest('base64url');
  const signedToken = `${payloadB64}.${signature}`;

  try {
    const config = ensureAdminConfig();
    config.sessions.push({
      token: signedToken,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(payload.exp).toISOString(),
    });

    if (config.sessions.length > 25) {
      config.sessions = config.sessions.slice(-25);
    }
    saveAdminConfig(config);
  } catch {
    // Ignore storage errors on read-only environments
  }

  return signedToken;
}

export function verifyAdminSession(token: string): boolean {
  if (!token) return false;

  // 1. Verify stateless HMAC signature
  try {
    const parts = token.split('.');
    if (parts.length === 2) {
      const [payloadB64, signature] = parts;
      const expectedSignature = crypto.createHmac('sha256', SESSION_SECRET).update(payloadB64).digest('base64url');

      if (crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature))) {
        const payloadJson = Buffer.from(payloadB64, 'base64url').toString('utf-8');
        const payload = JSON.parse(payloadJson);
        if (payload && typeof payload.exp === 'number' && payload.exp > Date.now()) {
          return true;
        }
      }
    }
  } catch {
    // Fall back to session list
  }

  // 2. Check session list in config
  try {
    const config = ensureAdminConfig();
    const now = new Date().toISOString();
    return config.sessions.some((s) => s.token === token && s.expiresAt > now);
  } catch {
    return false;
  }
}

export function removeAdminSession(token: string): void {
  try {
    const config = ensureAdminConfig();
    config.sessions = config.sessions.filter((s) => s.token !== token);
    saveAdminConfig(config);
  } catch {
    // Ignore
  }
}
