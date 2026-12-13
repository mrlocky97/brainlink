export function generateCombinations(
  groups: string[][],
  index: number = 0,
  current: string = '',
): void {
  const currentGroup = groups[index];

  if (index === groups.length) {
    console.log(current);
    return;
  }

  if (!currentGroup) {
    return;
  }
  index++;
  for (const element of currentGroup) {
    generateCombinations(groups, index, current + element);
  }
}
