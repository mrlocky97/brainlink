import type { Connection } from '../models/connection';
import type { GameNode } from '../models/game-node';
import type { Segment } from '../models/segment';
import type { SolverStats } from '../models/execution-statistics';
import type { SolverResult } from '../models/solver-result';

import { buildGraph } from './graph-builder';

import { buildNodeIndex, createSegment, hasIntersection } from '../../shared/solver-utils';
import { createSolverStats } from '../../shared/solver-statistics';

export function solveGeometric(nodes: GameNode[], stats?: SolverStats): Connection[] | null {
  const brainCount = nodes.filter((node) => node.type === 'BRAIN').length;
  const circleCount = nodes.filter((node) => node.type === 'CIRCLE').length;

  if (brainCount !== circleCount) {
    return null;
  }

  const graph = buildGraph(nodes);
  const nodeIndex = buildNodeIndex(nodes);

  const brains = Array.from(graph.keys());

  const usedCircles = new Set<string>();
  const selectedConnections: Connection[] = [];
  const selectedSegments: Segment[] = [];

  function backtrack(brainIndex: number): boolean {
    if (stats) {
      stats.recursiveCalls++;
      stats.maxDepth = Math.max(stats.maxDepth, brainIndex);
    }

    if (brainIndex === brains.length) {
      return true;
    }

    const brainId = brains[brainIndex];

    if (brainId === undefined) {
      return false;
    }

    const candidates = graph.get(brainId) ?? [];

    for (const circleId of candidates) {
      if (stats) {
        stats.candidatesEvaluated++;
      }

      if (usedCircles.has(circleId)) {
        if (stats) {
          stats.prunedCandidates++;
        }
        continue;
      }

      const newSegment = createSegment(brainId, circleId, nodeIndex);

      if (newSegment === null) {
        if (stats) {
          stats.prunedCandidates++;
        }
        continue;
      }

      if (hasIntersection(newSegment, selectedSegments)) {
        if (stats) {
          stats.prunedCandidates++;
        }
        continue;
      }

      usedCircles.add(circleId);
      selectedConnections.push({ brainId, circleId });
      selectedSegments.push(newSegment);

      if (backtrack(brainIndex + 1)) {
        return true;
      }

      if (stats) {
        stats.backtracks++;
      }

      usedCircles.delete(circleId);
      selectedConnections.pop();
      selectedSegments.pop();
    }

    return false;
  }

  return backtrack(0) ? selectedConnections : null;
}

export function solveGeometricWithStats(nodes: GameNode[]): SolverResult {
  const stats: SolverStats = createSolverStats();

  const start = performance.now();

  const conections = solveGeometric(nodes, stats);

  const end = performance.now();
  const executionTime = end - start;

  stats.executionTimeMs = executionTime;
  return {
    solution: conections,
    stats: stats,
  };
}
