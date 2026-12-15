import { describe, it, expect } from 'vitest';
import { orderBrainsByCandidates } from
  '../core/algorithms/mrv-heuristic';

describe('MRV heuristic', () => {

  it('should prioritize brains with fewer candidates', () => {

    const graph = new Map<string, string[]>([
      ['B1', ['C1', 'C2', 'C3', 'C4']],
      ['B2', ['C3']],
      ['B3', ['C1', 'C2', 'C4']],
      ['B4', ['C2', 'C4']]
    ]);

    expect(orderBrainsByCandidates(graph)).toEqual([
      'B2', 'B4', 'B3', 'B1'
    ]);
  });

  it('should prioritize brains without candidates', () => {

    const graph = new Map<string, string[]>([
      ['B1', ['C1', 'C2']],
      ['B2', []],
      ['B3', ['C3']]
    ]);

    expect(orderBrainsByCandidates(graph)).toEqual([
      'B2', 'B3', 'B1'
    ]);
  });

  it('should return an empty array for an empty graph', () => {
    expect(
      orderBrainsByCandidates(new Map())
    ).toEqual([]);
  });

  it('should preserve order when candidate counts are equal', () => {

    const graph = new Map<string, string[]>([
      ['B1', ['C1']],
      ['B2', ['C2']]
    ]);

    expect(orderBrainsByCandidates(graph)).toEqual([
      'B1', 'B2'
    ]);
  });

});
