import { describe, it, expect, vi } from 'vitest';
import { generateCombinations } from '../core/algorithms/recursion-practice';

describe('generateCombinations', () => {
  it('should generate combinations with three groups', () => {
    const consoleSpy = vi
      .spyOn(console, 'log')
      .mockImplementation(() => {});

    try {
      generateCombinations([
        ['A', 'B'],
        ['1', '2'],
        ['X', 'Y']
      ]);

      expect(consoleSpy.mock.calls).toEqual([
        ['A1X'],
        ['A1Y'],
        ['A2X'],
        ['A2Y'],
        ['B1X'],
        ['B1Y'],
        ['B2X'],
        ['B2Y']
      ]);
    } finally {
      consoleSpy.mockRestore();
    }
  });
});
