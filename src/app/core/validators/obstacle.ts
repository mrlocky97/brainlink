import type { GameNode } from '../models/game-node';

function isBetween(value: number, start: number, end: number): boolean {
  return value > Math.min(start, end) && value < Math.max(start, end);
}

function isWithinRange(value: number, start: number, end: number): boolean {
  return value >= Math.min(start, end) && value <= Math.max(start, end);
}

function isSameAxis(value: number, start: number, end: number): boolean {
  return value === start && value === end;
}

export function hasObstacle(start: GameNode, end: GameNode, nodes: GameNode[]): boolean {
  return nodes.some((node) => {
    if (node.id === start.id || node.id === end.id) {
      return false;
    }

    const horizontalObstacle =
      isSameAxis(node.position.row, start.position.row, end.position.row) &&
      isBetween(node.position.col, start.position.col, end.position.col);

    const verticalObstacle =
      isSameAxis(node.position.col, start.position.col, end.position.col) &&
      isBetween(node.position.row, start.position.row, end.position.row);

    return horizontalObstacle || verticalObstacle;
  });
}
