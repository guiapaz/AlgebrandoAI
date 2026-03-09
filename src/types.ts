
/**
 * Tipos de ecuaciones soportadas por la aplicación.
 * @typedef {'quadratic' | 'linear-system'} EquationType
 */
export type EquationType = 'quadratic' | 'linear-system';

/**
 * Coeficientes para una ecuación cuadrática de la forma ax² + bx + c = 0.
 * @interface QuadraticCoefficients
 */
export interface QuadraticCoefficients {
  /** Coeficiente cuadrático (a) */
  a: number;
  /** Coeficiente lineal (b) */
  b: number;
  /** Término independiente (c) */
  c: number;
}

/**
 * Coeficientes para un sistema de ecuaciones lineales 2x2.
 * Ecuación 1: a1*x + b1*y = c1
 * Ecuación 2: a2*x + b2*y = c2
 * @interface LinearSystemCoefficients
 */
export interface LinearSystemCoefficients {
  /** Coeficiente de x en la primera ecuación */
  a1: number;
  /** Coeficiente de y en la primera ecuación */
  b1: number;
  /** Término independiente de la primera ecuación */
  c1: number;
  /** Coeficiente de x en la segunda ecuación */
  a2: number;
  /** Coeficiente de y en la segunda ecuación */
  b2: number;
  /** Término independiente de la segunda ecuación */
  c2: number;
}

/**
 * Representa un punto en el plano cartesiano bidimensional.
 * @interface Point
 */
export interface Point {
  /** Coordenada en el eje X */
  x: number;
  /** Coordenada en el eje Y */
  y: number;
  /** Etiqueta opcional para mostrar en el gráfico (ej. "Vértice") */
  label?: string;
}

/**
 * Representa un paso individual en la resolución de un problema matemático.
 * @interface SolverStep
 */
export interface SolverStep {
  /** Título descriptivo del paso */
  title: string;
  /** Expresión matemática en formato LaTeX */
  latex: string;
  /** Explicación detallada de lo que se realiza en este paso */
  explanation: string;
}

/**
 * Resultado completo de la resolución de una ecuación o sistema.
 * @interface SolverResult
 */
export interface SolverResult {
  /** Lista de pasos secuenciales para llegar a la solución */
  steps: SolverStep[];
  /** Raíces encontradas (soluciones en el eje X para cuadráticas) */
  roots: number[];
  /** Punto del vértice de la parábola (solo para cuadráticas) */
  vertex?: Point;
  /** Punto de intersección con el eje Y */
  yIntercept: Point;
  /** Punto de intersección entre dos rectas (solo para sistemas lineales) */
  intersection?: Point;
}
