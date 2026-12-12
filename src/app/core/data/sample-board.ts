import type { GameNode } from '../models/game-node';

export const sampleBoard: GameNode[] = [
  {
    id: 'B1',
    type: 'BRAIN',
    position: { row: 0, col: 0 }
  },
  {
    id: 'B2',
    type: 'BRAIN',
    position: { row: 2, col: 2 }
  },
  {
    id: 'B3',
    type: 'BRAIN',
    position: { row: 4, col: 4 }
  },
  {
    id: 'C1',
    type: 'CIRCLE',
    position: { row: 0, col: 2 }
  },
  {
    id: 'C2',
    type: 'CIRCLE',
    position: { row: 2, col: 4 }
  },
  {
    id: 'C3',
    type: 'CIRCLE',
    position: { row: 4, col: 0 }
  }
];
