
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Point, QuadraticCoefficients, LinearSystemCoefficients } from '../types';

interface GraphProps {
  type: 'quadratic' | 'linear-system';
  quadraticCoeffs?: QuadraticCoefficients;
  linearCoeffs?: LinearSystemCoefficients;
  criticalPoints?: Point[];
}

const Graph: React.FC<GraphProps> = ({ type, quadraticCoeffs, linearCoeffs, criticalPoints = [] }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 600;
    const height = 400;
    const margin = { top: 20, right: 20, bottom: 20, left: 20 };

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const xDomain = [-10, 10];
    const yDomain = [-10, 10];

    const xScale = d3.scaleLinear()
      .domain(xDomain)
      .range([margin.left, width - margin.right]);

    const yScale = d3.scaleLinear()
      .domain(yDomain)
      .range([height - margin.bottom, margin.top]);

    // Draw grid
    const xAxis = d3.axisBottom(xScale).ticks(20).tickSize(-(height - margin.top - margin.bottom));
    const yAxis = d3.axisLeft(yScale).ticks(20).tickSize(-(width - margin.left - margin.right));

    svg.append('g')
      .attr('class', 'grid text-gray-200')
      .attr('transform', `translate(0, ${yScale(0)})`)
      .call(xAxis)
      .selectAll('.tick line')
      .attr('stroke', '#e5e7eb')
      .attr('stroke-opacity', 0.5);

    svg.append('g')
      .attr('class', 'grid text-gray-200')
      .attr('transform', `translate(${xScale(0)}, 0)`)
      .call(yAxis)
      .selectAll('.tick line')
      .attr('stroke', '#e5e7eb')
      .attr('stroke-opacity', 0.5);

    // Draw main axes
    svg.append('line')
      .attr('x1', xScale(xDomain[0]))
      .attr('y1', yScale(0))
      .attr('x2', xScale(xDomain[1]))
      .attr('y2', yScale(0))
      .attr('stroke', '#374151')
      .attr('stroke-width', 2);

    svg.append('line')
      .attr('x1', xScale(0))
      .attr('y1', yScale(yDomain[0]))
      .attr('x2', xScale(0))
      .attr('y2', yScale(yDomain[1]))
      .attr('stroke', '#374151')
      .attr('stroke-width', 2);

    // Plot functions
    const line = d3.line<[number, number]>()
      .x(d => xScale(d[0]))
      .y(d => yScale(d[1]));

    const xValues = d3.range(xDomain[0], xDomain[1], 0.1);

    if (type === 'quadratic' && quadraticCoeffs) {
      const { a, b, c } = quadraticCoeffs;
      const points: [number, number][] = xValues.map(x => [x, a * x * x + b * x + c]);
      
      svg.append('path')
        .datum(points)
        .attr('fill', 'none')
        .attr('stroke', '#3b82f6')
        .attr('stroke-width', 3)
        .attr('d', line);
    } else if (type === 'linear-system' && linearCoeffs) {
      const { a1, b1, c1, a2, b2, c2 } = linearCoeffs;
      
      // Line 1: a1x + b1y = c1 => y = (c1 - a1x) / b1
      if (b1 !== 0) {
        const points1: [number, number][] = xValues.map(x => [x, (c1 - a1 * x) / b1]);
        svg.append('path')
          .datum(points1)
          .attr('fill', 'none')
          .attr('stroke', '#ef4444')
          .attr('stroke-width', 2)
          .attr('d', line);
      }

      // Line 2: a2x + b2y = c2 => y = (c2 - a2x) / b2
      if (b2 !== 0) {
        const points2: [number, number][] = xValues.map(x => [x, (c2 - a2 * x) / b2]);
        svg.append('path')
          .datum(points2)
          .attr('fill', 'none')
          .attr('stroke', '#10b981')
          .attr('stroke-width', 2)
          .attr('d', line);
      }
    }

    // Plot critical points
    criticalPoints.forEach(p => {
      if (p.x >= xDomain[0] && p.x <= xDomain[1] && p.y >= yDomain[0] && p.y <= yDomain[1]) {
        svg.append('circle')
          .attr('cx', xScale(p.x))
          .attr('cy', yScale(p.y))
          .attr('r', 5)
          .attr('fill', '#f59e0b')
          .attr('stroke', '#fff')
          .attr('stroke-width', 2);

        svg.append('text')
          .attr('x', xScale(p.x) + 8)
          .attr('y', yScale(p.y) - 8)
          .attr('font-size', '10px')
          .attr('fill', '#4b5563')
          .text(`${p.label} (${p.x.toFixed(1)}, ${p.y.toFixed(1)})`);
      }
    });

  }, [type, quadraticCoeffs, linearCoeffs, criticalPoints]);

  return (
    <div className="w-full bg-white rounded-xl shadow-sm border border-gray-100 p-4 overflow-hidden">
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
