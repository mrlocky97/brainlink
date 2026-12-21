import type { Connection } from '../models/connection';
import type { GameNode } from '../models/game-node';
import type { Segment } from '../models/segment';

import { buildGraph } from './graph-builder';
import { selectNextBrain } from './mrv-heuristic';

import { buildNodeIndex, createSegment } from '../../shared/solver-utils';
import { BrainSelection } from '../models/brain-selection';

export function solveDynamicMRV(nodes: GameNode[]): Connection[] | null {
  const brainCount = nodes.filter((node) => node.type === 'BRAIN').length;

  const circleCount = nodes.filter((node) => node.type === 'CIRCLE').length;

  if (brainCount !== circleCount) {
    return null;
  }

  const graph = buildGraph(nodes);
  const nodeIndex = buildNodeIndex(nodes);

  const assignedBrains = new Set<string>();
  const usedCircles = new Set<string>();

  const selectedConnections: Connection[] = [];
  const selectedSegments: Segment[] = [];

  function backtrack(): boolean {
    if (assignedBrains.size === brainCount) {
      return true;
    }

    const selection = selectNextBrain(
      graph,
      nodeIndex,
      assignedBrains,
      usedCircles,
      selectedSegments,
    );

    if (!selection || selection.candidates.length === 0) {
      return false;
    }

    const { brainId, candidates } = selection;

    for (const circleId of candidates) {
      const connection: Connection = {
        brainId,
        circleId,
      };

      const newSegment = createSegment(brainId, circleId, nodeIndex);
      if (newSegment === null) {
        continue;
      }

      assignedBrains.add(brainId);
      usedCircles.add(circleId);
      selectedConnections.push(connection);
      selectedSegments.push(newSegment);

      if (backtrack()) {
        return true;
      }

      assignedBrains.delete(brainId);
      usedCircles.delete(circleId);
      selectedConnections.pop();
      selectedSegments.pop();
    }

    return false;
  }

  return backtrack() ? selectedConnections : null;
}
