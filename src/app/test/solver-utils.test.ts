import type { GameNode } from '../core/models/game-node';
import type { Segment } from '../core/models/segment';

import { describe, it, expect } from 'vitest';

import { buildNodeIndex, getValidCandidates } from '../shared/solver-utils';

import { buildGraph } from '../core/algorithms/graph-builder';

describe('getValidCandidates', () => {
  const nodes: GameNode[] = [
    { id: 'B1', type: 'BRAIN', position: { row: 2, col: 0 } },
    { id: 'B2', type: 'BRAIN', position: { row: 0, col: 2 } },
    { id: 'C1', type: 'CIRCLE', position: { row: 2, col: 4 } },
    { id: 'C2', type: 'CIRCLE', position: { row: 4, col: 0 } },
    { id: 'C3', type: 'CIRCLE', position: { row: 4, col: 2 } },
  ];

  const graph = buildGraph(nodes);
  const nodeIndex = buildNodeIndex(nodes);

  it('should return all available candidates', () => {
    expect(getValidCandidates('B1', graph, nodeIndex, new Set(), [])).toEqual(['C1', 'C2']);
  });

  it('should exclude occupied circles', () => {
    expect(getValidCandidates('B1', graph, nodeIndex, new Set(['C1']), [])).toEqual(['C2']);
  });

  it('should exclude intersecting candidates', () => {
    const selectedSegments: Segment[] = [
      {
        start: { row: 0, col: 2 },
        end: { row: 4, col: 2 },
      },
    ];

    expect(getValidCandidates('B1', graph, nodeIndex, new Set(['C3']), selectedSegments)).toEqual([
      'C2',
    ]);
  });

  it('should return an empty array when no candidates remain', () => {
    expect(getValidCandidates('B1', graph, nodeIndex, new Set(['C1', 'C2']), [])).toEqual([]);
  });
});
