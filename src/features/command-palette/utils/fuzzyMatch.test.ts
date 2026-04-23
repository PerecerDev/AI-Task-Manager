import { describe, it, expect } from 'vitest';
import { filterCommandItems, fuzzyScore } from './fuzzyMatch';

describe('fuzzyScore', () => {
  it('returns high score for exact substring match', () => {
    expect(fuzzyScore('dash', 'Dashboard')).toBeGreaterThan(50);
  });

  it('returns 0 when characters do not match in order', () => {
    expect(fuzzyScore('xyz', 'Dashboard')).toBe(0);
  });

  it('returns 1 for empty query', () => {
    expect(fuzzyScore('', 'Dashboard')).toBe(1);
  });

  it('matches subsequence characters', () => {
    expect(fuzzyScore('dsh', 'Dashboard')).toBeGreaterThan(0);
  });
});

describe('filterCommandItems', () => {
  const items = [
    { id: '1', label: 'Dashboard', keywords: ['home'] },
    { id: '2', label: 'Projects', keywords: ['work'] },
    { id: '3', label: 'Settings', keywords: ['preferences'] },
  ];

  it('returns all items for empty query', () => {
    expect(filterCommandItems(items, '')).toHaveLength(3);
  });

  it('filters by label match', () => {
    const result = filterCommandItems(items, 'proj');
    expect(result).toHaveLength(1);
    expect(result[0].label).toBe('Projects');
  });

  it('filters by keyword match', () => {
    const result = filterCommandItems(items, 'home');
    expect(result).toHaveLength(1);
    expect(result[0].label).toBe('Dashboard');
  });
});
