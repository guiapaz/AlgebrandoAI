
export type EquationType = 'quadratic' | 'linear-system';

export interface QuadraticCoefficients {
  a: number;
  b: number;
  c: number;
}

export interface LinearSystemCoefficients {
  a1: number;
  b1: number;
  c1: number;
  a2: number;
  b2: number;
  c2: number;
}

export interface Point {
  x: number;
  y: number;
  label?: string;
}

export interface SolverStep {
  title: string;
  latex: string;
  explanation: string;
}

export interface SolverResult {
  steps: SolverStep[];
  roots: number[];
  vertex?: Point;
  yIntercept: Point;
  intersection?: Point;
}
