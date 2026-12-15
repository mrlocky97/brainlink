import { GameNode } from "../core/models/game-node";
import { Segment } from "../core/models/segment";
import { segmentsIntersect } from "../core/validators/intersections";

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
