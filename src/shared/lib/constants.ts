/** Simulated network delay for mock API calls */
export const MOCK_API_DELAY_MS = 300;

export function delay(ms: number = MOCK_API_DELAY_MS): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Storage key prefix per DATA_MODEL.md */
export const STORAGE_PREFIX = 'atm';

export function storageKey(entity: string, id?: string): string {
  return id ? `${STORAGE_PREFIX}_${entity}_${id}` : `${STORAGE_PREFIX}_${entity}`;
}
