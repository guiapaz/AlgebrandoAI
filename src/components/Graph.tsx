
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Point, QuadraticCoefficients, LinearSystemCoefficients } from '../types';

/**
 * Propiedades esperadas por el componente Graph.
 * @interface GraphProps
 */
interface GraphProps {
  /** Tipo de gráfico a renderizar: función cuadrática o sistema de ecuaciones lineales */
  type: 'quadratic' | 'linear-system';
  /** Coeficientes de la ecuación cuadrática (requerido si type es 'quadratic') */
  quadraticCoeffs?: QuadraticCoefficients;
  /** Coeficientes del sistema lineal (requerido si type es 'linear-system') */
  linearCoeffs?: LinearSystemCoefficients;
  /** Lista de puntos críticos a resaltar en el gráfico (vértice, raíces, intersección) */
  criticalPoints?: Point[];
}

/**
 * Componente de visualización gráfica basado en D3.js.
 * Dibuja un plano cartesiano interactivo y renderiza funciones cuadráticas o
 * sistemas de ecuaciones lineales, resaltando puntos críticos importantes.
 * 
 * @component
 */
const Graph: React.FC<GraphProps> = ({ type, quadraticCoeffs, linearCoeffs, criticalPoints = [] }) => {
  // Referencia al elemento SVG del DOM
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    // Dimensiones y márgenes del gráfico
    const width = 600;
    const height = 400;
    const margin = { top: 20, right: 20, bottom: 20, left: 20 };

    const svg = d3.select(svgRef.current);
    // Limpiar el gráfico anterior antes de volver a dibujar
    svg.selectAll('*').remove();

    // Dominio de los ejes X e Y (rango de valores a mostrar)
    const xDomain = [-10, 10];
    const yDomain = [-10, 10];

    // Escalas lineales para mapear los valores matemáticos a píxeles en pantalla
    const xScale = d3.scaleLinear()
      .domain(xDomain)
      .range([margin.left, width - margin.right]);

    const yScale = d3.scaleLinear()
      .domain(yDomain)
      .range([height - margin.bottom, margin.top]);

    // Configuración de los ejes y la cuadrícula
    const xAxis = d3.axisBottom(xScale).ticks(20).tickSize(-(height - margin.top - margin.bottom));
    const yAxis = d3.axisLeft(yScale).ticks(20).tickSize(-(width - margin.left - margin.right));

    // Dibujar cuadrícula vertical (eje X)
    const gX = svg.append('g')
      .attr('class', 'grid text-gray-500 dark:text-gray-400')
      .attr('transform', `translate(0, ${yScale(0)})`)
      .call(xAxis);
      
    gX.selectAll('.tick line')
      .attr('class', 'stroke-gray-200 dark:stroke-gray-700')
      .attr('stroke-opacity', 0.5);
      
    gX.select('.domain').remove();

    // Dibujar cuadrícula horizontal (eje Y)
    const gY = svg.append('g')
      .attr('class', 'grid text-gray-500 dark:text-gray-400')
      .attr('transform', `translate(${xScale(0)}, 0)`)
      .call(yAxis);
      
    gY.selectAll('.tick line')
      .attr('class', 'stroke-gray-200 dark:stroke-gray-700')
      .attr('stroke-opacity', 0.5);
      
    gY.select('.domain').remove();

    // Dibujar los ejes principales (X=0, Y=0)
    svg.append('line')
      .attr('x1', xScale(xDomain[0]))
      .attr('y1', yScale(0))
      .attr('x2', xScale(xDomain[1]))
      .attr('y2', yScale(0))
      .attr('class', 'stroke-gray-700 dark:stroke-gray-300')
      .attr('stroke-width', 2);

    svg.append('line')
      .attr('x1', xScale(0))
      .attr('y1', yScale(yDomain[0]))
      .attr('x2', xScale(0))
      .attr('y2', yScale(yDomain[1]))
      .attr('class', 'stroke-gray-700 dark:stroke-gray-300')
      .attr('stroke-width', 2);

    // Generador de líneas de D3
    const line = d3.line<[number, number]>()
      .x(d => xScale(d[0]))
      .y(d => yScale(d[1]));

    // Generar valores de X para trazar las funciones
    const xValues = d3.range(xDomain[0], xDomain[1], 0.1);

    // Trazar función cuadrática
    if (type === 'quadratic' && quadraticCoeffs) {
      const { a, b, c } = quadraticCoeffs;
      const points: [number, number][] = xValues.map(x => [x, a * x * x + b * x + c]);
      
      svg.append('path')
        .datum(points)
        .attr('fill', 'none')
        .attr('class', 'stroke-blue-500 dark:stroke-blue-400')
        .attr('stroke-width', 3)
        .attr('d', line);
    } 
    // Trazar sistema de ecuaciones lineales
    else if (type === 'linear-system' && linearCoeffs) {
      const { a1, b1, c1, a2, b2, c2 } = linearCoeffs;
      
      // Línea 1: a1x + b1y = c1 => y = (c1 - a1x) / b1
      if (b1 !== 0) {
        const points1: [number, number][] = xValues.map(x => [x, (c1 - a1 * x) / b1]);
        svg.append('path')
          .datum(points1)
          .attr('fill', 'none')
          .attr('class', 'stroke-red-500 dark:stroke-red-400')
          .attr('stroke-width', 2)
          .attr('d', line);
      }

      // Línea 2: a2x + b2y = c2 => y = (c2 - a2x) / b2
      if (b2 !== 0) {
        const points2: [number, number][] = xValues.map(x => [x, (c2 - a2 * x) / b2]);
        svg.append('path')
          .datum(points2)
          .attr('fill', 'none')
          .attr('class', 'stroke-emerald-500 dark:stroke-emerald-400')
          .attr('stroke-width', 2)
          .attr('d', line);
      }
    }

    // Dibujar y etiquetar los puntos críticos
    criticalPoints.forEach(p => {
      // Solo dibujar el punto si está dentro del dominio visible
      if (p.x >= xDomain[0] && p.x <= xDomain[1] && p.y >= yDomain[0] && p.y <= yDomain[1]) {
        svg.append('circle')
          .attr('cx', xScale(p.x))
          .attr('cy', yScale(p.y))
          .attr('r', 5)
          .attr('class', 'fill-amber-500 stroke-white dark:stroke-gray-800')
          .attr('stroke-width', 2);

        svg.append('text')
          .attr('x', xScale(p.x) + 8)
          .attr('y', yScale(p.y) - 8)
          .attr('font-size', '10px')
          .attr('class', 'fill-gray-600 dark:fill-gray-300')
          .text(`${p.label} (${p.x.toFixed(1)}, ${p.y.toFixed(1)})`);
      }
    });

  }, [type, quadraticCoeffs, linearCoeffs, criticalPoints]);

  return (
    <div className="w-full bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 overflow-hidden">
      <svg
        ref={svgRef}
        viewBox="0 0 600 400"
        className="w-full h-auto"
        style={{ maxWidth: '100%' }}
      />
    </div>
  );
};

export default Graph;
