
import React from 'react';
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';

export const Encyclopedia: React.FC = () => {
  return (
    <div className="space-y-8 max-w-4xl mx-auto p-6">
      <section>
        <h2 className="text-2xl font-serif italic text-gray-900 mb-4 border-b border-gray-200 pb-2">
          1. Funciones Cuadráticas
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Una función cuadrática es una función polinómica de grado 2, cuya forma general es:
        </p>
        <BlockMath math="f(x) = ax^2 + bx + c" />
        <p className="text-gray-700 leading-relaxed mt-4">
          Donde <InlineMath math="a, b, c" /> son constantes reales y <InlineMath math="a \neq 0" />. La representación gráfica de esta función es una <strong>parábola</strong>.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-2">El Vértice</h3>
            <p className="text-sm text-gray-600">
              Es el punto extremo de la parábola (mínimo si <InlineMath math="a > 0" /> o máximo si <InlineMath math="a < 0" />).
              Se calcula como:
            </p>
            <InlineMath math="V = \left( \frac{-b}{2a}, f\left(\frac{-b}{2a}\right) \right)" />
          </div>
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-2">Discriminante (Δ)</h3>
            <p className="text-sm text-gray-600">
              Determina la cantidad de raíces reales:
            </p>
            <ul className="list-disc list-inside text-xs mt-2 space-y-1">
              <li><InlineMath math="\Delta > 0" />: Dos raíces reales distintas.</li>
              <li><InlineMath math="\Delta = 0" />: Una raíz real doble.</li>
              <li><InlineMath math="\Delta < 0" />: Sin raíces reales (raíces complejas).</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-serif italic text-gray-900 mb-4 border-b border-gray-200 pb-2">
          2. Sistemas de Ecuaciones Lineales
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Un sistema de dos ecuaciones con dos incógnitas busca encontrar los valores de <InlineMath math="x" /> e <InlineMath math="y" /> que satisfacen ambas igualdades simultáneamente:
        </p>
        <BlockMath math="\begin{cases} a_1x + b_1y = c_1 \\ a_2x + b_2y = c_2 \end{cases}" />
        <p className="text-gray-700 leading-relaxed mt-4">
          Geométricamente, la solución representa el <strong>punto de intersección</strong> entre dos rectas en el plano cartesiano.
        </p>
        
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mt-4">
          <h3 className="font-semibold text-blue-800 mb-2">Métodos de Resolución</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-blue-700">
            <li><strong>Sustitución:</strong> Despejar una variable en una ecuación y sustituirla en la otra.</li>
            <li><strong>Igualación:</strong> Despejar la misma variable en ambas ecuaciones e igualarlas.</li>
            <li><strong>Reducción:</strong> Sumar o restar ecuaciones para eliminar una variable.</li>
          </ul>
        </div>
      </section>
    </div>
  );
};
