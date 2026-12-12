import type { Segment } from '../models/segment';

function isHorizontal(segment: Segment): boolean {
  return segment.start.row === segment.end.row && segment.start.col !== segment.end.col;
}

function isVertical(segment: Segment): boolean {
  return segment.start.col === segment.end.col && segment.start.row !== segment.end.row;
}

function isWithinRange(value: number, start: number, end: number): boolean {
  return value >= Math.min(start, end) && value <= Math.max(start, end);
}

function perpendicularIntersection(horizontal: Segment, vertical: Segment): boolean {
  const rowHorizontal = horizontal.start.row;
  const colVertical = vertical.start.col;

  const withinHorizontalRange = isWithinRange(
    colVertical,
    horizontal.start.col,
    horizontal.end.col,
  );

  const withinVerticalRange = isWithinRange(rowHorizontal, vertical.start.row, vertical.end.row);

  return withinHorizontalRange && withinVerticalRange;
}

export function segmentsIntersect(a: Segment, b: Segment): boolean {
  if (isHorizontal(a) && isVertical(b)) {
    return perpendicularIntersection(a, b);
  }

  if (isVertical(a) && isHorizontal(b)) {
    return perpendicularIntersection(b, a);
  }

  if (isHorizontal(a) && isHorizontal(b)) {
    return (
      a.start.row === b.start.row &&
      intervalsOverlap(a.start.col, a.end.col, b.start.col, b.end.col)
    );
  }

  if (isVertical(a) && isVertical(b)) {
    return (
      a.start.col === b.start.col &&
      intervalsOverlap(a.start.row, a.end.row, b.start.row, b.end.row)
    );
  }

  return false;
}

function intervalsOverlap(aStart: number, aEnd: number, bStart: number, bEnd: number): boolean {
  const minA = Math.min(aStart, aEnd);
  const maxA = Math.max(aStart, aEnd);
  const minB = Math.min(bStart, bEnd);
  const maxB = Math.max(bStart, bEnd);
  const maxOfMins = Math.max(minA, minB);
  const minOfMaxs = Math.min(maxA, maxB);

  return maxOfMins <= minOfMaxs;
}
