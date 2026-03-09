
import React, { useState, useMemo } from 'react';
import { QuadraticCoefficients, SolverResult } from '../types';
import { solveQuadratic } from '../utils/math';
import { InlineMath, BlockMath } from 'react-katex';
import Graph from './Graph';
import { Calculator, TrendingUp, Info } from 'lucide-react';

const QuadraticSolver: React.FC = () => {
  const [coeffs, setCoeffs] = useState<QuadraticCoefficients>({ a: 1, b: -2, c: -3 });

  const result = useMemo(() => solveQuadratic(coeffs), [coeffs]);

  const criticalPoints = useMemo(() => {
    const points = [];
    if (result.vertex) points.push(result.vertex);
    result.roots.forEach((r, i) => points.push({ x: r, y: 0, label: `Raíz ${i + 1}` }));
    points.push(result.yIntercept);
    return points;
  }, [result]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Calculator size={20} className="text-blue-500" />
            Parámetros de la Función
          </h3>
          <div className="grid grid-cols-3 gap-4">
            {(['a', 'b', 'c'] as const).map((key) => (
              <div key={key}>
                <label className="block text-xs font-mono text-gray-500 uppercase mb-1">{key}</label>
                <input
                  type="number"
                  value={coeffs[key]}
                  onChange={(e) => setCoeffs({ ...coeffs, [key]: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <BlockMath math={`f(x) = ${coeffs.a}x^2 + ${coeffs.b >= 0 ? '+' : ''}${coeffs.b}x + ${coeffs.c >= 0 ? '+' : ''}${coeffs.c}`} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Info size={20} className="text-emerald-500" />
            Resolución Paso a Paso
          </h3>
          <div className="space-y-6">
            {result.steps.map((step, i) => (
              <div key={i} className="relative pl-6 border-l-2 border-blue-100 pb-4 last:pb-0">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-2 border-white" />
                <h4 className="text-sm font-bold text-gray-800 mb-1">{step.title}</h4>
                <p className="text-xs text-gray-600 mb-2">{step.explanation}</p>
                <div className="bg-gray-50 p-2 rounded border border-gray-100">
                  <BlockMath math={step.latex} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="sticky top-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp size={20} className="text-amber-500" />
            Visualización Reactiva
          </h3>
          <Graph type="quadratic" quadraticCoeffs={coeffs} criticalPoints={criticalPoints} />
          
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
              <p className="text-xs font-bold text-blue-700 uppercase mb-1">Vértice</p>
              <p className="text-sm text-blue-900 font-mono">
                ({result.vertex?.x.toFixed(2)}, {result.vertex?.y.toFixed(2)})
              </p>
            </div>
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
              <p className="text-xs font-bold text-emerald-700 uppercase mb-1">Raíces</p>
              <p className="text-sm text-emerald-900 font-mono">
                {result.roots.length > 0 ? result.roots.map(r => r.toFixed(2)).join(', ') : 'Ninguna real'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuadraticSolver;
