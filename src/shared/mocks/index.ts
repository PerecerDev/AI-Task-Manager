import { MOCK_USERS } from './users';
import { MOCK_PROJECTS, MOCK_TASKS, MOCK_LABELS, MOCK_ACTIVITY } from './seed';

export { MOCK_USERS, DEMO_CREDENTIALS } from './users';
export { MOCK_PROJECTS, MOCK_TASKS, MOCK_LABELS, MOCK_ACTIVITY } from './seed';

const SEED_KEY = 'atm_seeded_v2';

export function initializeMockData(): void {
  if (localStorage.getItem(SEED_KEY)) return;

  localStorage.setItem('atm_projects', JSON.stringify(MOCK_PROJECTS));
  localStorage.setItem('atm_tasks', JSON.stringify(MOCK_TASKS));
  localStorage.setItem('atm_labels', JSON.stringify(MOCK_LABELS));
  localStorage.setItem('atm_activity', JSON.stringify(MOCK_ACTIVITY));
  localStorage.setItem('atm_users', JSON.stringify(MOCK_USERS));
  localStorage.setItem(SEED_KEY, 'true');
}

export function resetMockData(): void {
  localStorage.removeItem(SEED_KEY);
  localStorage.removeItem('atm_projects');
  localStorage.removeItem('atm_tasks');
  localStorage.removeItem('atm_labels');
  localStorage.removeItem('atm_activity');
  localStorage.removeItem('atm_users');
  initializeMockData();
}
