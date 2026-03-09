
import { QuadraticCoefficients, LinearSystemCoefficients, SolverResult, Point } from '../types';

/**
 * Resuelve una ecuación cuadrática de la forma ax² + bx + c = 0.
 * Calcula el discriminante, las raíces (si existen) y el vértice de la parábola.
 * Genera una lista de pasos explicativos con formato LaTeX para mostrar el proceso.
 * 
 * @param {QuadraticCoefficients} coeffs - Objeto con los coeficientes a, b y c de la ecuación.
 * @returns {SolverResult} Un objeto que contiene los pasos de resolución, las raíces, el vértice y la intersección en Y.
 */
export function solveQuadratic(coeffs: QuadraticCoefficients): SolverResult {
  const { a, b, c } = coeffs;
  const steps = [];
  const discriminant = b * b - 4 * a * c;

  steps.push({
    title: 'Identificación de Coeficientes',
    latex: `a = ${a}, b = ${b}, c = ${c}`,
    explanation: 'Primero identificamos los coeficientes de la función cuadrática $ax^2 + bx + c$.'
  });

  steps.push({
    title: 'Cálculo del Discriminante (Δ)',
    latex: `\\Delta = b^2 - 4ac = (${b})^2 - 4(${a})(${c}) = ${discriminant}`,
    explanation: 'El discriminante nos indica la naturaleza de las raíces.'
  });

  const roots: number[] = [];
  if (discriminant > 0) {
    const r1 = (-b + Math.sqrt(discriminant)) / (2 * a);
    const r2 = (-b - Math.sqrt(discriminant)) / (2 * a);
    roots.push(r1, r2);
    steps.push({
      title: 'Aplicación de la Fórmula General',
      latex: `x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a} = \\frac{-(${b}) \\pm \\sqrt{${discriminant}}}{2(${a})}`,
      explanation: 'Como $\\Delta > 0$, existen dos raíces reales distintas.'
    });
    steps.push({
      title: 'Raíces Encontradas',
      latex: `x_1 = ${r1.toFixed(2)}, x_2 = ${r2.toFixed(2)}`,
      explanation: 'Estas son las intersecciones con el eje X.'
    });
  } else if (discriminant === 0) {
    const r = -b / (2 * a);
    roots.push(r);
    steps.push({
      title: 'Raíz Única (Doble)',
      latex: `x = \\frac{-b}{2a} = \\frac{-(${b})}{2(${a})} = ${r.toFixed(2)}`,
      explanation: 'Como $\\Delta = 0$, la parábola toca el eje X en un solo punto (el vértice).'
    });
  } else {
    steps.push({
      title: 'Sin Raíces Reales',
      latex: `\\Delta < 0`,
      explanation: 'El discriminante es negativo, por lo que la parábola no cruza el eje X en el plano real.'
    });
  }

  if (a === 0) {
    steps.push({
      title: 'Análisis de Grado',
      latex: `a = 0`,
      explanation: 'Como $a=0$, la función no es cuadrática sino lineal ($bx + c$).'
    });
    const r = -c / b;
    if (b !== 0) {
      roots.push(r);
      steps.push({
        title: 'Raíz Lineal',
        latex: `x = -c/b = -(${c})/(${b}) = ${r.toFixed(2)}`,
        explanation: 'La intersección con el eje X se halla despejando x.'
      });
    }
    return {
      steps,
      roots,
      yIntercept: { x: 0, y: c, label: 'Ordenada al origen' }
    };
  }

  const vx = -b / (2 * a);
  const vy = a * vx * vx + b * vx + c;
  const vertex = { x: vx, y: vy, label: 'Vértice' };

  steps.push({
    title: 'Cálculo del Vértice',
    latex: `V = \\left( \\frac{-b}{2a}, f\\left(\\frac{-b}{2a}\\right) \\right) = (${vx.toFixed(2)}, ${vy.toFixed(2)})`,
    explanation: 'El vértice es el punto máximo o mínimo de la parábola.'
  });

  return {
    steps,
    roots,
    vertex,
    yIntercept: { x: 0, y: c, label: 'Ordenada al origen' }
  };
}

/**
 * Resuelve un sistema de ecuaciones lineales 2x2 utilizando la regla de Cramer (determinantes).
 * Genera una lista de pasos explicativos con formato LaTeX para mostrar el proceso.
 * 
 * @param {LinearSystemCoefficients} coeffs - Objeto con los coeficientes del sistema (a1, b1, c1, a2, b2, c2).
 * @returns {SolverResult} Un objeto que contiene los pasos de resolución y el punto de intersección (si existe).
 */
export function solveLinearSystem(coeffs: LinearSystemCoefficients): SolverResult {
  const { a1, b1, c1, a2, b2, c2 } = coeffs;
  const steps = [];

  // Determinante principal del sistema
  const D = a1 * b2 - a2 * b1;

  steps.push({
    title: 'Sistema Planteado',
    latex: `\\begin{cases} ${a1}x + ${b1}y = ${c1} \\\\ ${a2}x + ${b2}y = ${c2} \\end{cases}`,
    explanation: 'Planteamos el sistema de dos ecuaciones lineales con dos incógnitas.'
  });

  if (D === 0) {
    steps.push({
      title: 'Análisis de Compatibilidad',
      latex: `D = a_1b_2 - a_2b_1 = ${a1}(${b2}) - ${a2}(${b1}) = 0`,
      explanation: 'El determinante es cero. El sistema puede ser incompatible o compatible indeterminado (rectas paralelas o coincidentes).'
    });
    return { steps, roots: [], yIntercept: { x: 0, y: 0 } };
  }

  const Dx = c1 * b2 - c2 * b1;
  const Dy = a1 * c2 - a2 * c1;
  const x = Dx / D;
  const y = Dy / D;

  steps.push({
    title: 'Método de Cramer (Determinantes)',
    latex: `D = ${D}, D_x = ${Dx}, D_y = ${Dy}`,
    explanation: 'Calculamos los determinantes para hallar las variables.'
  });

  steps.push({
    title: 'Solución del Sistema',
    latex: `x = \\frac{D_x}{D} = ${x.toFixed(2)}, y = \\frac{D_y}{D} = ${y.toFixed(2)}`,
    explanation: 'El punto de intersección de las dos rectas es la solución única.'
  });

  return {
    steps,
    roots: [],
    intersection: { x, y, label: 'Intersección' },
    yIntercept: { x: 0, y: 0 } // No se usa estrictamente para sistemas de la misma manera
  };
}
