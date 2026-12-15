export interface SolverStats {
  recursiveCalls: number;
  candidatesEvaluated: number;
  backtracks: number;
  prunedCandidates: number;
  maxDepth: number;
  executionTimeMs: number;
}
