import type { Connection } from './connection';
import type { SolverStats } from './execution-statistics';

export interface SolverResult {
  solution: Connection[] | null;
  stats: SolverStats;
}
