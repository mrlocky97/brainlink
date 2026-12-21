import type { GameNode } from '../core/models/game-node';

import { describe, expect, it } from 'vitest';

import { solveStaticMRV } from '../core/algorithms/static-mrv-backtracking';

describe('Static MRV Solver', () => {
  it('should solve a simple board', () => {
    const nodes: GameNode[] = [
      { id: 'B1', type: 'BRAIN', position: { row: 0, col: 0 } },
      { id: 'C1', type: 'CIRCLE', position: { row: 0, col: 2 } },
    ];

    expect(solveStaticMRV(nodes)).toEqual([{ brainId: 'B1', circleId: 'C1' }]);
  });

  it('should prioritize brains with fewer candidates', () => {
    const nodes: GameNode[] = [
      { id: 'B1', type: 'BRAIN', position: { row: 0, col: 0 } },
      { id: 'B2', type: 'BRAIN', position: { row: 4, col: 2 } },
      { id: 'C1', type: 'CIRCLE', position: { row: 0, col: 2 } },
      { id: 'C2', type: 'CIRCLE', position: { row: 2, col: 0 } },
    ];

    expect(solveStaticMRV(nodes)).toEqual([
      { brainId: 'B2', circleId: 'C1' },
      { brainId: 'B1', circleId: 'C2' },
    ]);
  });

  it('should reject intersecting connections', () => {
    const nodes: GameNode[] = [
      { id: 'B1', type: 'BRAIN', position: { row: 2, col: 0 } },
      { id: 'B2', type: 'BRAIN', position: { row: 0, col: 2 } },
      { id: 'C1', type: 'CIRCLE', position: { row: 2, col: 4 } },
      { id: 'C2', type: 'CIRCLE', position: { row: 4, col: 2 } },
    ];

    expect(solveStaticMRV(nodes)).toBeNull();
  });

  it('should reject unequal numbers of brains and circles', () => {
    const nodes: GameNode[] = [{ id: 'B1', type: 'BRAIN', position: { row: 0, col: 0 } }];

    expect(solveStaticMRV(nodes)).toBeNull();
  });

  it('should return an empty solution for an empty board', () => {
    expect(solveStaticMRV([])).toEqual([]);
  });
});
