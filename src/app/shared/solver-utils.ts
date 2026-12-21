import type { GameNode } from '../core/models/game-node';
import type { Segment } from '../core/models/segment';
import type { SolverStats } from '../core/models/execution-statistics';

import { segmentsIntersect } from '../core/validators/intersections';

export function buildNodeIndex(nodes: GameNode[]): Map<string, GameNode> {
  const nodeIndex = new Map<string, GameNode>();

  for (const node of nodes) {
    nodeIndex.set(node.id, node);
  }
  return nodeIndex;
}

export function createSegment(
  brainId: string,
  circleId: string,
  nodeIndex: Map<string, GameNode>,
): Segment | null {
  const brain = nodeIndex.get(brainId);
  const circle = nodeIndex.get(circleId);
  if (!brain || !circle) {
    return null;
  }
  return {
    start: brain.position,
    end: circle.position,
  };
}

export function hasIntersection(candidate: Segment, selectedSegments: Segment[]): boolean {
  return selectedSegments.some((segment) => segmentsIntersect(segment, candidate));
}

export function getValidCandidates(
  brainId: string,
  graph: Map<string, string[]>,
  nodeIndex: Map<string, GameNode>,
  usedCircles: Set<string>,
  selectedSegments: Segment[],
  stats?: SolverStats,
): string[] {
  const candidates = graph.get(brainId) ?? [];

  return candidates.filter((circleId) => {
    if (stats) {
      stats.candidatesEvaluated++;
    }
    if (usedCircles.has(circleId)) {
      if (stats) {
        stats.prunedCandidates++;
      }
      return false;
    }
    const newSegment = createSegment(brainId, circleId, nodeIndex);
    if (newSegment === null) {
      if (stats) {
        stats.prunedCandidates++;
      }
      return false;
    }

    if (hasIntersection(newSegment, selectedSegments)) {
      if (stats) {
        stats.prunedCandidates++;
      }
      return false;
    }

    return true;
  });
}
