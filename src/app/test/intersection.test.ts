import type { Segment } from '../core/models/segment';

import { describe, it, expect } from 'vitest';
import { segmentsIntersect } from '../core/validators/intersections';

describe('segmentsIntersect', () => {
  it('should detect overlapping vertical segments', () => {
    const a: Segment = {
      start: { row: 1, col: 3 },
      end: { row: 5, col: 3 },
    };

    const b: Segment = {
      start: { row: 4, col: 3 },
      end: { row: 7, col: 3 },
    };

    expect(segmentsIntersect(a, b)).toBe(true);
  });

  it('should not intersect separated vertical segments', () => {
    const a: Segment = {
      start: { row: 1, col: 3 },
      end: { row: 5, col: 3 },
    };

    const b: Segment = {
      start: { row: 6, col: 3 },
      end: { row: 8, col: 3 },
    };

    expect(segmentsIntersect(a, b)).toBe(false);
  });
});
