import { Position } from "./positions";

export interface Segment {
  start: Position;
  end: Position;
}

const horizontal: Segment = {
  start: { row: 3, col: 1 },
  end:   { row: 3, col: 6 }
};

const vertical: Segment = {
  start: { row: 1, col: 4 },
  end:   { row: 5, col: 4 }
};
