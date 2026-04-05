import type { User } from '@/shared/types';

export const MOCK_USERS: User[] = [
  {
    id: 'user-1',
    email: 'demo@aitaskmanager.dev',
    name: 'Alex Morgan',
    avatarUrl: undefined,
    createdAt: '2026-01-15T10:00:00.000Z',
  },
  {
    id: 'user-2',
    email: 'sarah@aitaskmanager.dev',
    name: 'Sarah Chen',
    createdAt: '2026-01-20T10:00:00.000Z',
  },
  {
    id: 'user-3',
    email: 'mike@aitaskmanager.dev',
    name: 'Mike Johnson',
    createdAt: '2026-02-01T10:00:00.000Z',
  },
];

export const DEMO_CREDENTIALS = {
  email: 'demo@aitaskmanager.dev',
  password: 'demo1234',
} as const;
