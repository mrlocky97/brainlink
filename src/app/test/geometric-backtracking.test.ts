import { describe, it, expect } from 'vitest';
import { solveGeometric } from '../core/algorithms/geometric-backtracking';
import type { GameNode } from '../core/models/game-node';

describe('Geometric backtracking solver', () => {
  it('should solve a simple board', () => {
    const nodes: GameNode[] = [
      {
        id: 'B1',
        type: 'BRAIN',
        position: { row: 0, col: 0 },
      },
      {
        id: 'B2',
        type: 'BRAIN',
        position: { row: 4, col: 0 },
      },
      {
        id: 'C1',
        type: 'CIRCLE',
        position: { row: 0, col: 4 },
      },
      {
        id: 'C2',
        type: 'CIRCLE',
        position: { row: 4, col: 4 },
      },
    ];

    expect(solveGeometric(nodes)).toEqual([
      { brainId: 'B1', circleId: 'C1' },
      { brainId: 'B2', circleId: 'C2' },
    ]);
  });

  it('should reject intersecting connections', () => {
    const nodes: GameNode[] = [
      {
        id: 'B1',
        type: 'BRAIN',
        position: { row: 2, col: 0 },
      },
      {
        id: 'B2',
        type: 'BRAIN',
        position: { row: 0, col: 2 },
      },
      {
        id: 'C1',
        type: 'CIRCLE',
        position: { row: 2, col: 4 },
      },
      {
        id: 'C2',
        type: 'CIRCLE',
        position: { row: 4, col: 2 },
      },
    ];

    expect(solveGeometric(nodes)).toBeNull();
  });

  it('should reject intersecting connections', () => {

    const nodes: GameNode[] = [
      {
        id: 'B1',
        type: 'BRAIN',
        position: { row: 2, col: 0 }
      },
      {
        id: 'B2',
        type: 'BRAIN',
        position: { row: 0, col: 2 }
      },
      {
        id: 'C1',
        type: 'CIRCLE',
        position: { row: 2, col: 4 }
      },
      {
        id: 'C2',
        type: 'CIRCLE',
        position: { row: 4, col: 2 }
      }
    ];

    expect(solveGeometric(nodes)).toBeNull();

  });

  it('should reject unequal numbers of brains and circles', () => {

    const nodes: GameNode[] = [
      {
        id: 'B1',
        type: 'BRAIN',
        position: { row: 0, col: 0 }
      },
      {
        id: 'B2',
        type: 'BRAIN',
        position: { row: 2, col: 0 }
      },
      {
        id: 'C1',
        type: 'CIRCLE',
        position: { row: 0, col: 4 }
      }
    ];

    expect(solveGeometric(nodes)).toBeNull();

  });

  it('should return an empty solution for an empty board', () => {

    expect(solveGeometric([])).toEqual([]);

  });

  it('should avoid connections blocked by other nodes', () => {

    const nodes: GameNode[] = [
      {
        id: 'B1',
        type: 'BRAIN',
        position: { row: 2, col: 0 },
      },
      {
        id: 'B2',
        type: 'BRAIN',
        position: { row: 2, col: 2 },
      },
      {
        id: 'C1',
        type: 'CIRCLE',
        position: { row: 2, col: 4 },
      },
      {
        id: 'C2',
        type: 'CIRCLE',
        position: { row: 4, col: 0 },
      },
    ];

    expect(solveGeometric(nodes)).toEqual([
      { brainId: 'B1', circleId: 'C2' },
      { brainId: 'B2', circleId: 'C1' },
    ]);

  });

  it('should backtrack after a geometric intersection', () => {
    const nodes: GameNode[] = [
      { id: 'B1', type: 'BRAIN', position: { row: 0, col: 3 } },
      { id: 'B2', type: 'BRAIN', position: { row: 1, col: 2 } },
      { id: 'B3', type: 'BRAIN', position: { row: 3, col: 4 } },
      { id: 'C1', type: 'CIRCLE', position: { row: 1, col: 4 } },
      { id: 'C2', type: 'CIRCLE', position: { row: 3, col: 3 } },
      { id: 'C3', type: 'CIRCLE', position: { row: 0, col: 1 } }
    ];

    expect(solveGeometric(nodes)).toEqual([
      { brainId: 'B1', circleId: 'C3' },
      { brainId: 'B2', circleId: 'C1' },
      { brainId: 'B3', circleId: 'C2' }
    ]);
  });
});
