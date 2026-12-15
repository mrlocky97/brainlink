import type { GameNode } from '../models/game-node';
import { isAligned } from '../validators/alignment';
import { hasObstacle } from '../validators/obstacle';

export function buildGraph(nodes: GameNode[]): Map<string, string[]> {
  const graph = new Map<string, string[]>();

  const brains = nodes.filter((node) => node.type === 'BRAIN');

  const circles = nodes.filter((node) => node.type === 'CIRCLE');

  brains.forEach((brain) => {
    const candidates: string[] = [];

    circles.forEach((circle) => {
      if (isAligned(brain.position, circle.position) &&
        !hasObstacle(brain, circle, nodes)) {
        candidates.push(circle.id);
      }
    });

    graph.set(brain.id, candidates);
  });

  return graph;
}
