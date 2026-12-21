import type { GameNode } from '../core/models/game-node';

import { describe, expect, it } from 'vitest';
import {
  solveDynamicMRV,
  solveDynamicMRVWithStats,
} from '../core/algorithms/dynamic-mrv-backtracking';

describe('Dynamic MRV Solver', () => {
  it('should solve a simple board', () => {
    const nodes: GameNode[] = [
      { id: 'B1', type: 'BRAIN', position: { row: 0, col: 0 } },
      { id: 'C1', type: 'CIRCLE', position: { row: 0, col: 2 } },
    ];

    expect(solveDynamicMRV(nodes)).toEqual([{ brainId: 'B1', circleId: 'C1' }]);
  });

  it('should prioritize the most constrained brain', () => {
    const nodes: GameNode[] = [
      { id: 'B1', type: 'BRAIN', position: { row: 0, col: 0 } },
      { id: 'B2', type: 'BRAIN', position: { row: 4, col: 2 } },
      { id: 'C1', type: 'CIRCLE', position: { row: 0, col: 2 } },
      { id: 'C2', type: 'CIRCLE', position: { row: 2, col: 0 } },
    ];

    expect(solveDynamicMRV(nodes)).toEqual([
      { brainId: 'B2', circleId: 'C1' },
      { brainId: 'B1', circleId: 'C2' },
    ]);
  });

  it('should reject intersecting connections', () => {
    const nodes: GameNode[] = [
      { id: 'B1', type: 'BRAIN', position: { row: 2, col: 0 } },
      { id: 'B2', type: 'BRAIN', position: { row: 0, col: 2 } },
      { id: 'C1', type: 'CIRCLE', position: { row: 2, col: 4 } },
      { id: 'C2', type: 'CIRCLE', position: { row: 4, col: 2 } },
    ];

    expect(solveDynamicMRV(nodes)).toBeNull();
  });

  it('should backtrack and restore the previous state', () => {
    const nodes: GameNode[] = [
      { id: 'B1', type: 'BRAIN', position: { row: 2, col: 0 } },
      { id: 'B2', type: 'BRAIN', position: { row: 1, col: 4 } },
      { id: 'B3', type: 'BRAIN', position: { row: 0, col: 2 } },
      { id: 'B4', type: 'BRAIN', position: { row: 4, col: 1 } },
      { id: 'C1', type: 'CIRCLE', position: { row: 2, col: 4 } },
      { id: 'C2', type: 'CIRCLE', position: { row: 0, col: 4 } },
      { id: 'C3', type: 'CIRCLE', position: { row: 4, col: 2 } },
      { id: 'C4', type: 'CIRCLE', position: { row: 4, col: 0 } },
    ];

    const result = solveDynamicMRV(nodes);

    expect(result).toHaveLength(4);

    expect(result).toEqual(
      expect.arrayContaining([
        { brainId: 'B1', circleId: 'C4' },
        { brainId: 'B2', circleId: 'C1' },
        { brainId: 'B3', circleId: 'C2' },
        { brainId: 'B4', circleId: 'C3' },
      ]),
    );
  });

  it('should reject unequal numbers of brains and circles', () => {
    const nodes: GameNode[] = [{ id: 'B1', type: 'BRAIN', position: { row: 0, col: 0 } }];

    expect(solveDynamicMRV(nodes)).toBeNull();
  });

  it('should return an empty solution for an empty board', () => {
    expect(solveDynamicMRV([])).toEqual([]);
  });

  it('should track dynamic MRV candidate evaluations', () => {
    const nodes: GameNode[] = [
      { id: 'B1', type: 'BRAIN', position: { row: 0, col: 0 } },
      { id: 'B2', type: 'BRAIN', position: { row: 4, col: 2 } },
      { id: 'C1', type: 'CIRCLE', position: { row: 0, col: 2 } },
      { id: 'C2', type: 'CIRCLE', position: { row: 2, col: 0 } },
    ];

    const result = solveDynamicMRVWithStats(nodes);

    expect(result.solution).toHaveLength(2);
    expect(result.stats.recursiveCalls).toBe(3);
    expect(result.stats.candidatesEvaluated).toBe(5);
    expect(result.stats.backtracks).toBe(0);
    expect(result.stats.prunedCandidates).toBe(1);
    expect(result.stats.maxDepth).toBe(2);
    expect(result.stats.executionTimeMs).toBeGreaterThanOrEqual(0);
  });
});
