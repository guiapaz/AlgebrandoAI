
import React, { useState } from 'react';
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';
import { CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';

interface Problem {
  id: number;
  title: string;
  context: string;
  equation: string;
  guide: string;
  answer: string;
}

const problems: Problem[] = [
  {
    id: 1,
    title: "Trayectoria de un Proyectil",
    context: "Un balón es lanzado hacia arriba siguiendo la función $h(t) = -5t^2 + 20t + 2$, donde $h$ es la altura en metros y $t$ el tiempo en segundos.",
    equation: "-5t^2 + 20t + 2 = 0",
    guide: "Usa la fórmula general para hallar el tiempo en que el balón toca el suelo ($h=0$). Calcula el vértice para hallar la altura máxima.",
    answer: "Altura máxima: 22m a los 2s. Toca el suelo aprox. a los 4.1s."
  },
  {
    id: 2,
    title: "Optimización de Ingresos",
    context: "Una empresa vende $x$ unidades a un precio $p = 100 - 2x$. El ingreso es $I(x) = x(100 - 2x) = -2x^2 + 100x$.",
    equation: "-2x^2 + 100x = 0",
    guide: "Halla el vértice de la parábola para determinar cuántas unidades maximizan el ingreso.",
    answer: "25 unidades maximizan el ingreso (Ingreso máximo: $1250)."
  },
  {
    id: 3,
    title: "Mezclas Químicas",
    context: "Se tienen dos soluciones ácidas. La mezcla A tiene 20% de ácido y la B 50%. Se necesitan 10 litros al 30%.",
    equation: "\\begin{cases} x + y = 10 \\\\ 0.2x + 0.5y = 3 \\end{cases}",
    guide: "Plantea el sistema de ecuaciones donde $x$ e $y$ son los litros de cada solución.",
    answer: "6.67 litros de la solución A y 3.33 litros de la solución B."
  },
  {
    id: 4,
    title: "Cercado de Terreno",
    context: "Se dispone de 120 metros de cerca para un terreno rectangular contra una pared. El área es $A(x) = x(120 - 2x)$.",
    equation: "-2x^2 + 120x = 0",
    guide: "Maximiza la función de área encontrando el vértice.",
    answer: "Dimensiones: 30m x 60m. Área máxima: 1800 m²."
  },
  {
    id: 5,
    title: "Punto de Equilibrio",
    context: "Costos: $C = 50x + 500$. Ingresos: $R = 75x$.",
    equation: "75x = 50x + 500",
    guide: "Iguala las funciones para hallar el punto donde no hay pérdidas ni ganancias.",
    answer: "20 unidades vendidas."
  },
  {
    id: 6,
    title: "Puente Colgante",
    context: "El cable de un puente sigue la forma $y = 0.001x^2 + 10$.",
    equation: "0.001x^2 + 10 = 20",
    guide: "Halla a qué distancia del centro el cable alcanza una altura de 20m.",
    answer: "x = 100 metros."
  },
  {
    id: 7,
    title: "Inversión Bancaria",
    context: "Se invierten $5000 en dos cuentas, una al 5% y otra al 8% anual. El interés total fue $340.",
    equation: "\\begin{cases} x + y = 5000 \\\\ 0.05x + 0.08y = 340 \\end{cases}",
    guide: "Resuelve el sistema para hallar cuánto se invirtió en cada cuenta.",
    answer: "$2000 al 5% y $3000 al 8%."
  },
  {
    id: 8,
    title: "Velocidad y Distancia",
    context: "Dos autos parten de ciudades a 300km. Uno va a 60km/h y otro a 90km/h en sentidos opuestos.",
    equation: "60t + 90t = 300",
    guide: "Calcula el tiempo de encuentro.",
    answer: "2 horas."
  },
  {
    id: 9,
    title: "Diseño de Jardín",
    context: "Un jardín rectangular de 10m x 15m se rodea de un camino de ancho uniforme $x$. El área total es 250 m².",
    equation: "(10+2x)(15+2x) = 250",
    guide: "Expande la ecuación y resuélvela como una cuadrática.",
    answer: "Ancho del camino: 2.15 metros aprox."
  },
  {
    id: 10,
    title: "Producción de Energía",
    context: "La eficiencia de un panel solar varía con la temperatura $T$: $E(T) = -0.5T^2 + 20T + 50$.",
    equation: "-0.5T^2 + 20T + 50 = 0",
    guide: "Halla la temperatura óptima (vértice).",
    answer: "Temperatura óptima: 20°C."
  }
];

export const ProblemSet: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-4">
      <h2 className="text-3xl font-serif italic text-gray-900 mb-8">Problemario de Aplicación Real</h2>
      {problems.map((p) => (
        <div key={p.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <button
            onClick={() => setExpandedId(expandedId === p.id ? null : p.id)}
            className="w-full text-left p-5 flex items-center justify-between hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold text-sm">
                {p.id}
              </span>
              <h3 className="font-semibold text-gray-800">{p.title}</h3>
            </div>
            {expandedId === p.id ? <ChevronUp className="text-gray-400" /> : <ChevronDown className="text-gray-400" />}
          </button>
          
          {expandedId === p.id && (
            <div className="p-5 border-t border-gray-100 bg-gray-50/50 space-y-4">
              <p className="text-gray-700 italic">"{p.context}"</p>
              <div className="bg-white p-3 rounded border border-gray-200">
                <p className="text-xs font-mono text-gray-500 uppercase mb-2">Modelo Matemático</p>
                <BlockMath math={p.equation} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900 mb-1 flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-500" />
                  Guía de Resolución
                </h4>
                <p className="text-sm text-gray-600">{p.guide}</p>
              </div>
              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm font-bold text-emerald-700">Respuesta Verificable:</p>
                <p className="text-sm text-emerald-600">{p.answer}</p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
