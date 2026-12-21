import type { GameNode } from '../core/models/game-node';

import { describe, expect, it } from 'vitest';
import { solveGeometricWithStats } from '../core/algorithms/geometric-backtracking';
import { solveStaticMRVWithStats } from '../core/algorithms/static-mrv-backtracking';

import { createSolverStats } from '../shared/solver-statistics';

describe('Solver statistics', () => {
  it('should initialize all statistics to zero', () => {
    expect(createSolverStats()).toEqual({
      recursiveCalls: 0,
      candidatesEvaluated: 0,
      backtracks: 0,
      prunedCandidates: 0,
      maxDepth: 0,
      executionTimeMs: 0,
    });
  });

  it('should track statistics for a simple board', () => {
    const nodes: GameNode[] = [
      { id: 'B1', type: 'BRAIN', position: { row: 0, col: 0 } },
      { id: 'C1', type: 'CIRCLE', position: { row: 0, col: 2 } },
    ];

    const result = solveGeometricWithStats(nodes);

    expect(result.solution).toHaveLength(1);
    expect(result.stats.recursiveCalls).toBe(2);
    expect(result.stats.candidatesEvaluated).toBe(1);
    expect(result.stats.backtracks).toBe(0);
    expect(result.stats.prunedCandidates).toBe(0);
    expect(result.stats.maxDepth).toBe(1);
    expect(result.stats.executionTimeMs).toBeGreaterThanOrEqual(0);
  });

  it('should track statistics for an empty board', () => {
    const result = solveGeometricWithStats([]);

    expect(result.solution).toEqual([]);
    expect(result.stats.recursiveCalls).toBe(1);
    expect(result.stats.candidatesEvaluated).toBe(0);
    expect(result.stats.backtracks).toBe(0);
    expect(result.stats.prunedCandidates).toBe(0);
    expect(result.stats.maxDepth).toBe(0);
  });

  it('should track backtracks and pruned candidates', () => {
    const nodes: GameNode[] = [
      { id: 'B1', type: 'BRAIN', position: { row: 0, col: 0 } },
      { id: 'B2', type: 'BRAIN', position: { row: 4, col: 2 } },
      { id: 'C1', type: 'CIRCLE', position: { row: 0, col: 2 } },
      { id: 'C2', type: 'CIRCLE', position: { row: 2, col: 0 } },
    ];

    const result = solveGeometricWithStats(nodes);

    expect(result.solution).toEqual([
      { brainId: 'B1', circleId: 'C2' },
      { brainId: 'B2', circleId: 'C1' },
    ]);

    expect(result.stats.recursiveCalls).toBe(4);
    expect(result.stats.candidatesEvaluated).toBe(4);
    expect(result.stats.backtracks).toBe(1);
    expect(result.stats.prunedCandidates).toBe(1);
    expect(result.stats.maxDepth).toBe(2);
  });

  it('should reduce backtracking using static MRV', () => {
    const nodes: GameNode[] = [
      { id: 'B1', type: 'BRAIN', position: { row: 0, col: 0 } },
      { id: 'B2', type: 'BRAIN', position: { row: 4, col: 2 } },
      { id: 'C1', type: 'CIRCLE', position: { row: 0, col: 2 } },
      { id: 'C2', type: 'CIRCLE', position: { row: 2, col: 0 } },
    ];

    const geometric = solveGeometricWithStats(nodes);
    const staticMRV = solveStaticMRVWithStats(nodes);

    expect(staticMRV.solution).toHaveLength(2);

    expect(staticMRV.stats.recursiveCalls).toBe(3);
    expect(staticMRV.stats.candidatesEvaluated).toBe(3);
    expect(staticMRV.stats.backtracks).toBe(0);
    expect(staticMRV.stats.prunedCandidates).toBe(1);
    expect(staticMRV.stats.maxDepth).toBe(2);

    expect(staticMRV.stats.backtracks).toBeLessThan(
      geometric.stats.backtracks
    );
  });
});
