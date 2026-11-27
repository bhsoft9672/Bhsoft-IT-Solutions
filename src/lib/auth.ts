import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const ADMIN_FILE = path.join(DATA_DIR, 'admin.json');

export interface AdminCredentials {
  username: string;
  passwordHash: string;
  salt: string;
  sessions: { token: string; createdAt: string; expiresAt: string }[];
}

function ensureAdminConfig(): AdminCredentials {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(ADMIN_FILE)) {
    // Initial default admin credentials: admin / Bhsoft@2026!
    const salt = crypto.randomBytes(16).toString('hex');
    const defaultPassword = process.env.ADMIN_INITIAL_PASSWORD || 'Bhsoft@2026!';
    const passwordHash = crypto.pbkdf2Sync(defaultPassword, salt, 10000, 64, 'sha512').toString('hex');

    const initialConfig: AdminCredentials = {
      username: 'admin',
      passwordHash,
      salt,
      sessions: [],
    };

    fs.writeFileSync(ADMIN_FILE, JSON.stringify(initialConfig, null, 2), 'utf-8');
    return initialConfig;
  }

  try {
    const raw = fs.readFileSync(ADMIN_FILE, 'utf-8');
    return JSON.parse(raw) as AdminCredentials;
  } catch (err) {
    console.error('Error reading admin config:', err);
    throw err;
  }
}

function saveAdminConfig(config: AdminCredentials): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(ADMIN_FILE, JSON.stringify(config, null, 2), 'utf-8');
}

export function verifyAdminPassword(password: string): boolean {
  const config = ensureAdminConfig();
  const hash = crypto.pbkdf2Sync(password, config.salt, 10000, 64, 'sha512').toString('hex');
  return hash === config.passwordHash;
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
  // Clear old sessions
  config.sessions = [];
  saveAdminConfig(config);
}

export function createAdminSession(): string {
  const config = ensureAdminConfig();
  const token = crypto.randomBytes(32).toString('hex');
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000); // 7 days

  config.sessions.push({
    token,
    createdAt: now.toISOString(),
    expiresAt: expiresAt.toISOString(),
  });

  // Keep last 15 active sessions
  if (config.sessions.length > 15) {
    config.sessions = config.sessions.slice(-15);
  }

  saveAdminConfig(config);
  return token;
}

export function verifyAdminSession(token: string): boolean {
  if (!token) return false;
  const config = ensureAdminConfig();
  const now = new Date().toISOString();

  const session = config.sessions.find(
    (s) => s.token === token && s.expiresAt > now
  );

  return !!session;
}

export function removeAdminSession(token: string): void {
  const config = ensureAdminConfig();
  config.sessions = config.sessions.filter((s) => s.token !== token);
  saveAdminConfig(config);
}
