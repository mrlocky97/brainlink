import type { Connection } from '../models/connection';
import type { GameNode } from '../models/game-node';
import type { Segment } from '../models/segment';
import type { SolverStats } from '../models/execution-statistics';
import type { SolverResult } from '../models/solver-result';

import { buildGraph } from './graph-builder';
import { selectNextBrain } from './mrv-heuristic';

import { buildNodeIndex, createSegment } from '../../shared/solver-utils';
import { createSolverStats } from '../../shared/solver-statistics';


export function solveDynamicMRV(nodes: GameNode[], stats?: SolverStats): Connection[] | null {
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
    if (stats) {
      stats.recursiveCalls++;
      stats.maxDepth = Math.max(stats.maxDepth, assignedBrains.size);
    }
    if (assignedBrains.size === brainCount) {
      return true;
    }

    const selection = selectNextBrain(
      graph,
      nodeIndex,
      assignedBrains,
      usedCircles,
      selectedSegments,
      stats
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

      if (stats) {
        stats.backtracks++;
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

export function solveDynamicMRVWithStats(
  nodes: GameNode[]
): SolverResult {
  const stats: SolverStats = createSolverStats();
  const start = performance.now();
  const conections = solveDynamicMRV(nodes, stats);
  const end = performance.now();
  const executionTime = end - start;
  stats.executionTimeMs = executionTime;
  return {
    solution: conections,
    stats: stats,
  };

}
