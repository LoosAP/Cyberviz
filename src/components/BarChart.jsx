import * as d3 from 'd3';
import React, { useEffect, useRef } from 'react';

const BarChart = ({ data }) => {
  const svgRef = useRef();

  useEffect(() => {
    if (!data || data.length === 0) return;

    const svg = d3.select(svgRef.current);
    const width = 500;
    const height = 300;
    const margin = { top: 20, right: 30, bottom: 40, left: 60 };

    svg.selectAll("*").remove(); // Clear previous renders

    const xScale = d3.scaleBand()
      .domain(data.map(d => d.year))
      .range([margin.left, width - margin.right])
      .padding(0.2);

    const yScale = d3.scaleLinear()
      .domain([0, d3.max(data, d => d.incidents)])
      .nice()
      .range([height - margin.bottom, margin.top]);

    // Draw the bars
    svg.append("g")
      .attr("fill", "#69b3a2")
      .selectAll("rect")
      .data(data)
      .join("rect")
        .attr("x", d => xScale(d.year))
        .attr("y", d => yScale(d.incidents))
        .attr("height", d => yScale(0) - yScale(d.incidents))
        .attr("width", xScale.bandwidth());

    // Draw X-axis
    svg.append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(xScale).tickFormat(d3.format("d")));

    // Draw Y-axis
    svg.append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(yScale).ticks(5).tickFormat(d => `${d/1000}k`));

  }, [data]); // Re-run effect if data changes

  return (
    <svg ref={svgRef} width={500} height={300}></svg>
  );
};

export default BarChart;