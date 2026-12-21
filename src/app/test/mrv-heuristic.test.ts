import type { Segment } from '../core/models/segment';
import type { GameNode } from '../core/models/game-node';

import { describe, it, expect } from 'vitest';
import { orderBrainsByCandidates, selectNextBrain } from '../core/algorithms/mrv-heuristic';

import { buildNodeIndex } from '../shared/solver-utils';

describe('MRV heuristic', () => {
  it('should prioritize brains with fewer candidates', () => {
    const graph = new Map<string, string[]>([
      ['B1', ['C1', 'C2', 'C3', 'C4']],
      ['B2', ['C3']],
      ['B3', ['C1', 'C2', 'C4']],
      ['B4', ['C2', 'C4']],
    ]);

    expect(orderBrainsByCandidates(graph)).toEqual(['B2', 'B4', 'B3', 'B1']);
  });

  it('should prioritize brains without candidates', () => {
    const graph = new Map<string, string[]>([
      ['B1', ['C1', 'C2']],
      ['B2', []],
      ['B3', ['C3']],
    ]);

    expect(orderBrainsByCandidates(graph)).toEqual(['B2', 'B3', 'B1']);
  });

  it('should return an empty array for an empty graph', () => {
    expect(orderBrainsByCandidates(new Map())).toEqual([]);
  });

  it('should preserve order when candidate counts are equal', () => {
    const graph = new Map<string, string[]>([
      ['B1', ['C1']],
      ['B2', ['C2']],
    ]);

    expect(orderBrainsByCandidates(graph)).toEqual(['B1', 'B2']);
  });
});

describe('Dynamic MRV heuristic', () => {
  const nodes: GameNode[] = [
    { id: 'B1', type: 'BRAIN', position: { row: 2, col: 0 } },
    { id: 'B2', type: 'BRAIN', position: { row: 0, col: 2 } },
    { id: 'B3', type: 'BRAIN', position: { row: 6, col: 4 } },
    { id: 'C1', type: 'CIRCLE', position: { row: 2, col: 4 } },
    { id: 'C2', type: 'CIRCLE', position: { row: 4, col: 0 } },
    { id: 'C3', type: 'CIRCLE', position: { row: 4, col: 2 } },
    { id: 'C4', type: 'CIRCLE', position: { row: 6, col: 6 } },
  ];

  const nodeIndex = buildNodeIndex(nodes);

  const graph = new Map<string, string[]>([
    ['B3', ['C1', 'C4']],
    ['B1', ['C1', 'C2']],
    ['B2', ['C3']],
  ]);

  it('should select the brain with fewer valid candidates', () => {
    expect(selectNextBrain(graph, nodeIndex, new Set(), new Set(), [])).toEqual({
      brainId: 'B2',
      candidates: ['C3'],
    });
  });

  it('should ignore assigned brains', () => {
    expect(selectNextBrain(graph, nodeIndex, new Set(['B2']), new Set(['C3']), [])).toEqual({
      brainId: 'B3',
      candidates: ['C1', 'C4'],
    });
  });

  it('should recalculate candidates based on intersections', () => {
    const selectedSegments: Segment[] = [
      {
        start: { row: 0, col: 2 },
        end: { row: 4, col: 2 },
      },
    ];

    expect(
      selectNextBrain(graph, nodeIndex, new Set(['B2']), new Set(['C3']), selectedSegments),
    ).toEqual({
      brainId: 'B1',
      candidates: ['C2'],
    });
  });

  it('should prioritize brains with zero valid candidates', () => {
    expect(selectNextBrain(graph, nodeIndex, new Set(), new Set(['C3']), [])).toEqual({
      brainId: 'B2',
      candidates: [],
    });
  });

  it('should return null when all brains are assigned', () => {
    expect(
      selectNextBrain(graph, nodeIndex, new Set(['B1', 'B2', 'B3']), new Set(), []),
    ).toBeNull();
  });
});
