import type { Position } from "../models/positions";


export function isAligned(
  a: Position,
  b: Position
): boolean {
  const sameRow = a.row === b.row;
  const sameCol = a.col === b.col;

  return sameRow !== sameCol;
}
