export interface AuthSession {
  accessToken: string;
  refreshToken?: string;
  expiresAt: string;
  userId: string;
}

export interface SessionStore {
  get(): Promise<AuthSession | null>;
  save(session: AuthSession): Promise<void>;
  clear(): Promise<void>;
}

// API INTEGRATION:
// POST /auth/login
// POST /auth/register
// POST /auth/refresh
// POST /auth/logout
// GET /auth/session
export const sessionStorePlaceholder: SessionStore = {
  async get(): Promise<AuthSession | null> {
    throw new Error('Session storage is not configured.');
  },
  async save(_session: AuthSession): Promise<void> {
    throw new Error('Session storage is not configured.');
  },
  async clear(): Promise<void> {
    throw new Error('Session storage is not configured.');
  },
};
