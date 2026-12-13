import { describe, it, expect } from 'vitest';
import { solve } from '../core/algorithms/backtracking';

describe('Backtracking solver', () => {
  it('should solve a simple graph', () => {
    const graph = new Map<string, string[]>([
      ['B1', ['C1']],
      ['B2', ['C2']],
    ]);

    expect(solve(graph)).toEqual([
      { brainId: 'B1', circleId: 'C1' },
      { brainId: 'B2', circleId: 'C2' },
    ]);
  });

  it('should backtrack when a candidate is unavailable', () => {
    const graph = new Map<string, string[]>([
      ['B1', ['C1', 'C2']],
      ['B2', ['C1', 'C3']],
      ['B3', ['C3']],
    ]);

    expect(solve(graph)).toEqual([
      { brainId: 'B1', circleId: 'C2' },
      { brainId: 'B2', circleId: 'C1' },
      { brainId: 'B3', circleId: 'C3' },
    ]);
  });

  it('should return null when no solution exists', () => {
    const graph = new Map<string, string[]>([
      ['B1', ['C1']],
      ['B2', ['C1']],
    ]);

    expect(solve(graph)).toBeNull();
  });

  it('should return an empty solution for an empty graph', () => {
    const graph = new Map<string, string[]>();

    expect(solve(graph)).toEqual([]);
  });
});
