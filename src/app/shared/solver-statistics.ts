import type { SolverStats } from '../core/models/execution-statistics';

export function createSolverStats(): SolverStats {
  return {
    backtracks: 0,
    candidatesEvaluated: 0,
    executionTimeMs: 0,
    maxDepth: 0,
    prunedCandidates: 0,
    recursiveCalls: 0,
  };
}
