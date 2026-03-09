
import React, { useState, useMemo } from 'react';
import { LinearSystemCoefficients, SolverResult } from '../types';
import { solveLinearSystem } from '../utils/math';
import { InlineMath, BlockMath } from 'react-katex';
import Graph from './Graph';
import { Calculator, TrendingUp, Info } from 'lucide-react';

const LinearSystemSolver: React.FC = () => {
  const [coeffs, setCoeffs] = useState<LinearSystemCoefficients>({
    a1: 1, b1: 1, c1: 5,
    a2: 1, b2: -1, c2: 1
  });

  const result = useMemo(() => solveLinearSystem(coeffs), [coeffs]);

  const criticalPoints = useMemo(() => {
    return result.intersection ? [result.intersection] : [];
  }, [result]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Calculator size={20} className="text-blue-500" />
            Parámetros del Sistema
          </h3>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              {(['a1', 'b1', 'c1'] as const).map((key) => (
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
            <div className="grid grid-cols-3 gap-4">
              {(['a2', 'b2', 'c2'] as const).map((key) => (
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
          </div>
          <div className="mt-6 text-center">
            <BlockMath math={`\\begin{cases} ${coeffs.a1}x + ${coeffs.b1}y = ${coeffs.c1} \\\\ ${coeffs.a2}x + ${coeffs.b2}y = ${coeffs.c2} \\end{cases}`} />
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
          <Graph type="linear-system" linearCoeffs={coeffs} criticalPoints={criticalPoints} />
          
          <div className="mt-6">
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
              <p className="text-xs font-bold text-emerald-700 uppercase mb-1">Solución (Intersección)</p>
              <p className="text-sm text-emerald-900 font-mono">
                {result.intersection ? `(${result.intersection.x.toFixed(2)}, ${result.intersection.y.toFixed(2)})` : 'Sin solución única'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LinearSystemSolver;
