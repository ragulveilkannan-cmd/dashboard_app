import React, { useEffect, useRef, memo } from 'react';
import * as d3 from 'd3';
import type { ChartData } from '../../types';
import './PieChart.css';

interface PieChartProps {
  data: ChartData[];
  title?: string;
  width?: number;
  height?: number;
}

const PieChart: React.FC<PieChartProps> = memo(({ 
  data, 
  title = 'Pie Chart',
  width = 600,
  height = 400,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [legendData, setLegendData] = React.useState<Array<{ label: string; color: string; value: number }>>([]);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current || data.length === 0) return;

    // Clear previous chart
    d3.select(svgRef.current).selectAll('*').remove();

    // Get container dimensions
    const containerWidth = containerRef.current.clientWidth;
    const containerHeight = containerRef.current.clientHeight;

    const radius = Math.min(containerWidth, containerHeight) / 2 - 130;

    // Create SVG
    const svg = d3.select(svgRef.current)
      .attr('width', containerWidth * 0.6)
      .attr('height', containerHeight)
      .append('g')
      .attr('transform', `translate(${(containerWidth * 0.6) / 2},${containerHeight / 2})`);

    // Color scale
    const colorScale = d3.scaleOrdinal<string>()
      .domain(data.map(d => d.label))
      .range(d3.schemeSet3);

    // Create pie layout
    const pie = d3.pie<ChartData>()
      .value(d => d.value)
      .sort(null);

    // Create arc generator
    const arc = d3.arc<d3.PieArcDatum<ChartData>>()
      .innerRadius(radius * 0.5)
      .outerRadius(radius);

    const arcHover = d3.arc<d3.PieArcDatum<ChartData>>()
      .innerRadius(radius * 0.5)
      .outerRadius(radius * 1.1);

    // Create arcs
    const arcs = svg.selectAll('.arc')
      .data(pie(data))
      .enter()
      .append('g')
      .attr('class', 'arc');

    // Add path for each arc
    arcs.append('path')
      .datum((d: d3.PieArcDatum<ChartData>) => d)
      .attr('d', arc)
      .attr('fill', d => colorScale(d.data.label))
      .attr('stroke', 'white')
      .attr('stroke-width', 2)
      .style('cursor', 'pointer')
      .on('mouseover', function(_event, d: d3.PieArcDatum<ChartData>) {
        d3.select(this)
          .attr('d', arcHover(d) || '');

        // Show percentage in center
        svg.append('text')
          .attr('class', 'center-text')
          .attr('text-anchor', 'middle')
          .attr('dy', '-0.5em')
          .attr('font-size', '24px')
          .attr('font-weight', 'bold')
          .attr('fill', '#333')
          .text(`${((d.value / d3.sum(data, item => item.value)) * 100).toFixed(1)}%`);

        svg.append('text')
          .attr('class', 'center-text')
          .attr('text-anchor', 'middle')
          .attr('dy', '1.5em')
          .attr('font-size', '14px')
          .attr('fill', '#666')
          .text(d.data.label);
      })
      .on('mouseout', function(_event, d: d3.PieArcDatum<ChartData>) {
        d3.select(this)
          .attr('d', arc(d) || '');

        svg.selectAll('.center-text').remove();
      })
      .transition()
      .duration(800)
      .attrTween('d', function(d) {
        const interpolate = d3.interpolate({ startAngle: 0, endAngle: 0 }, d);
        return function(t) {
          return arc(interpolate(t)) || '';
        };
      });

    // Add labels
    arcs.append('text')
      .attr('transform', d => `translate(${arc.centroid(d)})`)
      .attr('text-anchor', 'middle')
      .attr('font-size', '12px')
      .attr('font-weight', 'bold')
      .attr('fill', 'white')
      .style('pointer-events', 'none')
      .text(d => {
        const percent = (d.value / d3.sum(data, d => d.value)) * 100;
        return percent > 5 ? `${percent.toFixed(0)}%` : '';
      });

    // Update legend
    const legend = data.map(d => ({
      label: d.label,
      color: colorScale(d.label),
      value: d.value,
    }));
    setLegendData(legend);

  }, [data, width, height]);

  return (
    <div className="chartContainer" ref={containerRef}>
      <h3 className="chartTitle">{title}</h3>
      <div className="chartContent">
        <svg ref={svgRef}></svg>
        <div className="legend">
          {legendData.map((item, i) => (
            <div key={i} className="legendItem">
              <div className="legendColor" style={{ background: item.color }} />
              <span>
                {item.label}: <strong>{item.value.toLocaleString()}</strong>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

PieChart.displayName = 'PieChart';

export default PieChart;
