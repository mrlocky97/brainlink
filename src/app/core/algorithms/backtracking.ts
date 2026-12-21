import type { Connection } from '../models/connection';

export function solve(graph: Map<string, string[]>): Connection[] | null {
  const brains = Array.from(graph.keys());

  const selectedConnections: Connection[] = [];

  const usedCircles = new Set<string>();
  const assignedBrains = new Set<string>();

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

      usedCircles.add(circleId);
      const conection: Connection = {
        brainId: brainId,
        circleId: circleId,
      };
      selectedConnections.push(conection);

      if (backtrack(brainIndex + 1)) {
        return true;
      }

      selectedConnections.pop();
      usedCircles.delete(circleId);
    }
    return false;
  }

  return backtrack(0) ? selectedConnections : null;
}
