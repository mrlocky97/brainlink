import type { Position } from "./positions";

export type NodeType = 'BRAIN' | 'CIRCLE';

export interface GameNode {
  id: string;
  type: NodeType;
  position: Position;
}
