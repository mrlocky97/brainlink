export function orderBrainsByCandidates(graph: Map<string, string[]>): string[] {
  const brains = Array.from(graph.keys());

  brains.sort((a, b) => {
    const countA = graph.get(a)?.length ?? 0;
    const countB = graph.get(b)?.length ?? 0;

    return countA - countB;
  });
  return brains;
}
