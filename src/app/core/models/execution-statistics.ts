export interface SolverStats {
  recursiveCalls: number; // Cada vez que entramos en backtrack(), incluido el caso base.
  candidatesEvaluated: number; //	Cada vez que evaluamos la validez de un candidato.
  backtracks: number; // Cada vez que deshacemos una asignación fallida.
  prunedCandidates: number; // Cuando descartamos un candidato durante su validación.
  maxDepth: number; // Cuando alcanzamos una profundidad superior a la anterior.
  executionTimeMs: number; // Al finalizar la ejecución completa del solver.
}
