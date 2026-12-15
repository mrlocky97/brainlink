import { buildNodeIndex, createSegment, hasIntersection } from '../../shared/solver-utils';
import { Connection } from '../models/connection';
import { GameNode } from '../models/game-node';
import { Segment } from '../models/segment';
import { buildGraph } from './graph-builder';
import { orderBrainsByCandidates } from './mrv-heuristic';

export function solveStaticMRV(nodes: GameNode[]): Connection[] | null {
  const brainCount = nodes.filter((node) => node.type === 'BRAIN').length;
  const circleCount = nodes.filter((node) => node.type === 'CIRCLE').length;

  if (brainCount !== circleCount) {
    return null;
  }

  const graph = buildGraph(nodes);

  const brains = orderBrainsByCandidates(graph);
  const nodeIndex = buildNodeIndex(nodes);

  const usedCircles = new Set<string>();
  const selectedConnections: Connection[] = [];
  const selectedSegments: Segment[] = [];

  function backtrack(brainIndex: number): boolean {
    if (brainIndex === brains.length) {
      return true;
    }

    const brainId = brains[brainIndex];

    if (brainId === undefined) {
      return false;
    }

    const candidates = graph.get(brainId) ?? [];

    for (const circleId of candidates) {
      if (usedCircles.has(circleId)) {
        continue;
      }
      const newSegment = createSegment(brainId, circleId, nodeIndex);

      if (newSegment === null) {
        continue;
      }
      if (hasIntersection(newSegment, selectedSegments)) {
        continue;
      }

      usedCircles.add(circleId);
      const newConnection: Connection = {
        brainId,
        circleId,
      };
      selectedConnections.push(newConnection);
      selectedSegments.push(newSegment);

      if (backtrack(brainIndex + 1)) {
        return true;
      }
      usedCircles.delete(circleId);
      selectedConnections.pop();
      selectedSegments.pop();
    }
    return false;
  }

  return backtrack(0) ? selectedConnections : null;
}
