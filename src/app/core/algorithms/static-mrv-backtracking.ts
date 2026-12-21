import type { Connection } from '../models/connection';
import type { GameNode } from '../models/game-node';
import type { Segment } from '../models/segment';
import type { SolverStats } from '../models/execution-statistics';
import type { SolverResult } from '../models/solver-result';

import { orderBrainsByCandidates } from './mrv-heuristic';
import { buildGraph } from './graph-builder';

import { createSolverStats } from '../../shared/solver-statistics';
import { buildNodeIndex, createSegment, hasIntersection } from '../../shared/solver-utils';

export function solveStaticMRV(nodes: GameNode[], stats?: SolverStats): Connection[] | null {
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
      const newConnection: Connection = {
        brainId,
        circleId,
      };
      selectedConnections.push(newConnection);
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

export function solveStaticMRVWithStats(nodes: GameNode[]): SolverResult {
  // TODO 1: Inicializar estadísticas.
  const stats: SolverStats = createSolverStats();

  // TODO 2: Registrar el tiempo inicial.
  const start = performance.now();

  // TODO 3: Ejecutar solveStaticMRV().
  const conections = solveStaticMRV(nodes, stats);

  // TODO 4: Almacenar el tiempo transcurrido.
  const end = performance.now();
  const executionTime = end - start;

  // TODO 5: Devolver solución y estadísticas.
  stats.executionTimeMs = executionTime;
  return {
    solution: conections,
    stats: stats,
  };
}
