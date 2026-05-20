import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const D3Graph = ({ onNodeClick }) => {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!svgRef.current) return;

    // Clear any existing SVG content before re-rendering
    d3.select(svgRef.current).selectAll('*').remove();

    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;

    const nodesData = [
      { id: 'You', group: 0, radius: 30, name: 'You', bio: 'Me, myself, and I', mutual: 0, interests: [] },
      // Friends
      { id: 'Alex', group: 1, radius: 22, name: 'Alex Morgan', bio: 'Data scientist', mutual: 12, interests: ['AI', 'Tech'] },
      { id: 'Priya', group: 1, radius: 22, name: 'Priya Patel', bio: 'UX Designer', mutual: 24, interests: ['Design', 'Art'] },
      { id: 'Ravi', group: 1, radius: 22, name: 'Ravi Kumar', bio: 'Backend Developer', mutual: 8, interests: ['Coding', 'Cricket'] },
      { id: 'Sarah', group: 1, radius: 22, name: 'Sarah Jenkins', bio: 'Product Manager', mutual: 15, interests: ['Management', 'Tech'] },
      // Suggested
      { id: 'Meera', group: 2, radius: 20, name: 'Meera Rao', bio: 'AI Researcher', mutual: 5, interests: ['AI', 'Robotics'] },
      { id: 'Jordan', group: 2, radius: 20, name: 'Jordan Lee', bio: 'Musician', mutual: 2, interests: ['Music', 'Art'] },
      { id: 'Kabir', group: 2, radius: 20, name: 'Kabir Singh', bio: 'Data Analyst', mutual: 7, interests: ['Data', 'Tech'] },
      { id: 'Zara', group: 2, radius: 20, name: 'Zara Ali', bio: 'Web3 Dev', mutual: 9, interests: ['Web3', 'Crypto'] },
      { id: 'Leo', group: 2, radius: 20, name: 'Leo Smith', bio: 'Fitness Coach', mutual: 3, interests: ['Sports', 'Health'] },
    ];

    const linksData = [
      // Solid blue (friends)
      { source: 'You', target: 'Alex', type: 'friend' },
      { source: 'You', target: 'Priya', type: 'friend' },
      { source: 'You', target: 'Ravi', type: 'friend' },
      { source: 'You', target: 'Sarah', type: 'friend' },
      // Orange dashed (suggested)
      { source: 'You', target: 'Meera', type: 'suggested' },
      { source: 'You', target: 'Jordan', type: 'suggested' },
      { source: 'You', target: 'Kabir', type: 'suggested' },
      { source: 'You', target: 'Zara', type: 'suggested' },
      { source: 'You', target: 'Leo', type: 'suggested' },
      // Inter-connections
      { source: 'Alex', target: 'Meera', type: 'suggested' },
      { source: 'Priya', target: 'Jordan', type: 'suggested' },
      { source: 'Ravi', target: 'Kabir', type: 'suggested' },
      { source: 'Sarah', target: 'Zara', type: 'suggested' },
      { source: 'Alex', target: 'Kabir', type: 'suggested' },
    ];

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .call(d3.zoom().scaleExtent([0.5, 3]).on('zoom', (event) => {
        g.attr('transform', event.transform);
      }));

    const g = svg.append('g');

    // Add glowing filter definition
    const defs = svg.append('defs');
    const filter = defs.append('filter')
      .attr('id', 'glow');
    filter.append('feGaussianBlur')
      .attr('stdDeviation', '4')
      .attr('result', 'coloredBlur');
    const feMerge = filter.append('feMerge');
    feMerge.append('feMergeNode').attr('in', 'coloredBlur');
    feMerge.append('feMergeNode').attr('in', 'SourceGraphic');

    const simulation = d3.forceSimulation(nodesData)
      .force('link', d3.forceLink(linksData).id(d => d.id).distance(120))
      .force('charge', d3.forceManyBody().strength(-400))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collide', d3.forceCollide().radius(d => d.radius + 10));

    // Draw lines
    const link = g.append('g')
      .selectAll('line')
      .data(linksData)
      .enter().append('line')
      .attr('stroke', d => d.type === 'friend' ? '#3b82f6' : '#f97316')
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', d => d.type === 'suggested' ? '5,5' : 'none')
      .attr('opacity', 0.6);

    // Draw nodes
    const node = g.append('g')
      .selectAll('g')
      .data(nodesData)
      .enter().append('g')
      .attr('cursor', 'pointer')
      .call(d3.drag()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended))
      .on('mouseover', function(event, d) {
        d3.select(this).select('circle')
          .transition().duration(200)
          .attr('r', d.radius + 5)
          .attr('filter', 'url(#glow)');
      })
      .on('mouseout', function(event, d) {
        d3.select(this).select('circle')
          .transition().duration(200)
          .attr('r', d.radius)
          .attr('filter', null);
      })
      .on('click', (event, d) => {
        if (onNodeClick) onNodeClick(d);
      });

    // Node circles
    node.append('circle')
      .attr('r', d => d.radius)
      .attr('fill', d => {
        if (d.group === 0) return '#7c3aed'; // You
        if (d.group === 1) return '#1e293b'; // Friend
        return '#1e293b'; // Suggested
      })
      .attr('stroke', d => {
        if (d.group === 0) return '#a78bfa';
        if (d.group === 1) return '#3b82f6';
        return '#f97316';
      })
      .attr('stroke-width', 3);

    // Initial text (inside circle)
    node.append('text')
      .text(d => d.id.charAt(0))
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'central')
      .attr('fill', 'white')
      .attr('font-size', d => d.group === 0 ? '20px' : '16px')
      .attr('font-weight', 'bold')
      .style('pointer-events', 'none');

    // Name label (below circle)
    node.append('text')
      .text(d => d.name)
      .attr('y', d => d.radius + 15)
      .attr('text-anchor', 'middle')
      .attr('fill', '#cbd5e1')
      .attr('font-size', '12px')
      .style('pointer-events', 'none');

    simulation.on('tick', () => {
      link
        .attr('x1', d => d.source.x)
        .attr('y1', d => d.source.y)
        .attr('x2', d => d.target.x)
        .attr('y2', d => d.target.y);

      node
        .attr('transform', d => `translate(${d.x},${d.y})`);
    });

    // Drag functions
    function dragstarted(event, d) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }

    function dragged(event, d) {
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragended(event, d) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }

    return () => {
      simulation.stop();
    };
  }, [onNodeClick]);

  return (
    <div className="w-full h-full relative" style={{ backgroundColor: '#0f0f1a' }}>
      <svg ref={svgRef} className="w-full h-full" />
      
      {/* Legend */}
      <div className="absolute bottom-6 left-6 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-xl flex flex-col gap-2 z-10">
        <h4 className="text-white text-sm font-bold mb-1">Network Legend</h4>
        <div className="flex items-center gap-3">
          <div className="w-4 h-0.5 bg-blue-500"></div>
          <span className="text-gray-300 text-xs">Current Friends</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-4 h-0.5 bg-orange-500 border border-dashed"></div>
          <span className="text-gray-300 text-xs">Suggested Matches</span>
        </div>
      </div>
    </div>
  );
};

export default D3Graph;
