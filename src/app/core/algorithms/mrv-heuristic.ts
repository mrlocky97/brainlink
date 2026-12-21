import type { GameNode } from '../models/game-node';
import type { Segment } from '../models/segment';
import type { BrainSelection } from '../models/brain-selection';
import type { SolverStats } from '../models/execution-statistics';

import { getValidCandidates } from '../../shared/solver-utils';

export function orderBrainsByCandidates(graph: Map<string, string[]>): string[] {
  const brains = Array.from(graph.keys());

  brains.sort((a, b) => {
    const countA = graph.get(a)?.length ?? 0;
    const countB = graph.get(b)?.length ?? 0;

    return countA - countB;
  });
  return brains;
}

export function selectNextBrain(
  graph: Map<string, string[]>,
  nodeIndex: Map<string, GameNode>,
  assignedBrains: Set<string>,
  usedCircles: Set<string>,
  selectedSegments: Segment[],
  stats?: SolverStats,
): BrainSelection | null {
  let best: BrainSelection | null = null;

  for (const brainId of graph.keys()) {
    if (assignedBrains.has(brainId)) {
      continue;
    }
    const newValidCandidates = getValidCandidates(
      brainId,
      graph,
      nodeIndex,
      usedCircles,
      selectedSegments,
      stats,
    );
    if (newValidCandidates.length === 0) {
      return {
        brainId,
        candidates: newValidCandidates,
      };
    }
    if (best === null || newValidCandidates.length < best.candidates.length) {
      best = {
        brainId: brainId,
        candidates: newValidCandidates,
      };
    }
  }

  return best;
}
