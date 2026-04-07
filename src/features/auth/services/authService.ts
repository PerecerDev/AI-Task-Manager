import { delay } from '@/shared/lib';
import { DEMO_CREDENTIALS, MOCK_USERS } from '@/shared/mocks';
import type { User } from '@/shared/types';

const AUTH_SESSION_KEY = 'atm_auth_session';

interface AuthSession {
  userId: string;
  token: string;
  expiresAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

function getSession(): AuthSession | null {
  const raw = localStorage.getItem(AUTH_SESSION_KEY);
  if (!raw) return null;
  try {
    const session = JSON.parse(raw) as AuthSession;
    if (new Date(session.expiresAt) < new Date()) {
      localStorage.removeItem(AUTH_SESSION_KEY);
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    await delay();

    const { email, password } = credentials;
    if (email !== DEMO_CREDENTIALS.email || password !== DEMO_CREDENTIALS.password) {
      throw new Error('Invalid email or password');
    }

    const user = MOCK_USERS.find((u) => u.email === email);
    if (!user) throw new Error('User not found');

    const token = `mock_token_${crypto.randomUUID()}`;
    const session: AuthSession = {
      userId: user.id,
      token,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    };
    localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));

    return { user, token };
  },

  async logout(): Promise<void> {
    await delay(100);
    localStorage.removeItem(AUTH_SESSION_KEY);
  },

  async getCurrentUser(): Promise<User | null> {
    await delay(100);
    const session = getSession();
    if (!session) return null;
    return MOCK_USERS.find((u) => u.id === session.userId) ?? null;
  },

  isAuthenticated(): boolean {
    return getSession() !== null;
  },
};
