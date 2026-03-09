
import React from 'react';
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';

/**
 * Componente que muestra una enciclopedia teórica sobre los temas de álgebra abordados en la aplicación.
 * Proporciona explicaciones detalladas, fórmulas en formato LaTeX y conceptos clave sobre
 * funciones cuadráticas y sistemas de ecuaciones lineales.
 * 
 * @component
 */
export const Encyclopedia: React.FC = () => {
  return (
    <div className="space-y-8 max-w-4xl mx-auto p-6">
      {/* Sección de Funciones Cuadráticas */}
      <section>
        <h2 className="text-2xl font-serif italic text-gray-900 dark:text-white mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">
          1. Funciones Cuadráticas
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          Una función cuadrática es una función polinómica de grado 2, cuya forma general es:
        </p>
        <div className="dark:text-white">
          <BlockMath math="f(x) = ax^2 + bx + c" />
        </div>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
          Donde <InlineMath math="a, b, c" /> son constantes reales y <InlineMath math="a \neq 0" />. La representación gráfica de esta función es una <strong>parábola</strong>.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">El Vértice</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Es el punto extremo de la parábola (mínimo si <InlineMath math="a > 0" /> o máximo si <InlineMath math="a < 0" />).
              Se calcula como:
            </p>
            <div className="dark:text-white">
              <InlineMath math="V = \left( \frac{-b}{2a}, f\left(\frac{-b}{2a}\right) \right)" />
            </div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Discriminante (Δ)</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Determina la cantidad de raíces reales:
            </p>
            <ul className="list-disc list-inside text-xs mt-2 space-y-1 dark:text-gray-300">
              <li><InlineMath math="\Delta > 0" />: Dos raíces reales distintas.</li>
              <li><InlineMath math="\Delta = 0" />: Una raíz real doble.</li>
              <li><InlineMath math="\Delta < 0" />: Sin raíces reales (raíces complejas).</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Sección de Sistemas de Ecuaciones Lineales */}
      <section>
        <h2 className="text-2xl font-serif italic text-gray-900 dark:text-white mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">
          2. Sistemas de Ecuaciones Lineales
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          Un sistema de dos ecuaciones con dos incógnitas busca encontrar los valores de <InlineMath math="x" /> e <InlineMath math="y" /> que satisfacen ambas igualdades simultáneamente:
        </p>
        <div className="dark:text-white">
          <BlockMath math="\begin{cases} a_1x + b_1y = c_1 \\ a_2x + b_2y = c_2 \end{cases}" />
        </div>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
          Geométricamente, la solución representa el <strong>punto de intersección</strong> entre dos rectas en el plano cartesiano.
        </p>
        
        <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg border border-blue-100 dark:border-blue-800/50 mt-4">
          <h3 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">Métodos de Resolución</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-blue-700 dark:text-blue-200">
            <li><strong>Sustitución:</strong> Despejar una variable en una ecuación y sustituirla en la otra.</li>
            <li><strong>Igualación:</strong> Despejar la misma variable en ambas ecuaciones e igualarlas.</li>
            <li><strong>Reducción:</strong> Sumar o restar ecuaciones para eliminar una variable.</li>
          </ul>
        </div>
      </section>
    </div>
  );
};
