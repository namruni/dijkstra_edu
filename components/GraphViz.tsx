import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { GraphData, AlgorithmState } from '../types';

interface GraphVizProps {
  data: GraphData;
  state: AlgorithmState;
  width?: number; // Optional, handled by CSS mostly
  height?: number; // Optional
}

const GraphViz: React.FC<GraphVizProps> = ({ data, state }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  
  // Define dimensions that fit the coordinate system (100 to 700)
  // Adding padding: 0 to 800 width, 0 to 400 height
  const viewBoxWidth = 800;
  const viewBoxHeight = 400;

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous render

    // Define arrow markers
    svg.append("defs").append("marker")
      .attr("id", "arrowhead")
      .attr("viewBox", "0 -5 10 10")
      .attr("refX", 25) 
      .attr("refY", 0)
      .attr("markerWidth", 6)
      .attr("markerHeight", 6)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,-5L10,0L0,5")
      .attr("fill", "#94a3b8");

    // Draw Links
    svg.selectAll(".link")
      .data(data.links)
      .enter()
      .append("line")
      .attr("class", "link")
      .attr("x1", d => data.nodes.find(n => n.id === d.source)!.x)
      .attr("y1", d => data.nodes.find(n => n.id === d.source)!.y)
      .attr("x2", d => data.nodes.find(n => n.id === d.target)!.x)
      .attr("y2", d => data.nodes.find(n => n.id === d.target)!.y)
      .attr("stroke", d => {
        const isCurrentPath = 
          (state.currentNode === d.source && state.currentNeighbor === d.target) ||
          (state.currentNode === d.target && state.currentNeighbor === d.source);
        
        let isFinalPath = false;
        if(state.path.length > 1) {
            for(let i=0; i<state.path.length-1; i++){
                const u = state.path[i];
                const v = state.path[i+1];
                if((d.source === u && d.target === v) || (d.source === v && d.target === u)) {
                    isFinalPath = true;
                }
            }
        }

        if (isFinalPath) return "#10b981"; // Emerald 500
        if (isCurrentPath) return "#f59e0b"; // Amber 500
        return "#e2e8f0"; // Slate 200
      })
      .attr("stroke-width", d => {
         const isCurrentPath = 
          (state.currentNode === d.source && state.currentNeighbor === d.target) ||
          (state.currentNode === d.target && state.currentNeighbor === d.source);
         return isCurrentPath || state.path.length > 0 ? 5 : 3;
      })
      .attr("stroke-linecap", "round");

    // Draw Weights (Background)
    svg.selectAll(".weight-bg")
      .data(data.links)
      .enter()
      .append("rect")
      .attr("x", d => (data.nodes.find(n => n.id === d.source)!.x + data.nodes.find(n => n.id === d.target)!.x) / 2 - 12)
      .attr("y", d => (data.nodes.find(n => n.id === d.source)!.y + data.nodes.find(n => n.id === d.target)!.y) / 2 - 12)
      .attr("width", 24)
      .attr("height", 24)
      .attr("fill", "white")
      .attr("rx", 6)
      .attr("stroke", "#f1f5f9")
      .attr("stroke-width", 1);

    // Draw Weights (Text)
    svg.selectAll(".weight-text")
      .data(data.links)
      .enter()
      .append("text")
      .attr("x", d => (data.nodes.find(n => n.id === d.source)!.x + data.nodes.find(n => n.id === d.target)!.x) / 2)
      .attr("y", d => (data.nodes.find(n => n.id === d.source)!.y + data.nodes.find(n => n.id === d.target)!.y) / 2)
      .attr("dy", ".35em")
      .attr("text-anchor", "middle")
      .text(d => d.weight)
      .attr("fill", "#64748b")
      .attr("font-size", "13px")
      .attr("font-weight", "800");

    // Draw Nodes
    const nodeGroup = svg.selectAll(".node")
      .data(data.nodes)
      .enter()
      .append("g")
      .attr("transform", d => `translate(${d.x},${d.y})`)
      .attr("cursor", "pointer");

    // Node Shadow
    nodeGroup.append("circle")
        .attr("r", 28)
        .attr("fill", "black")
        .attr("opacity", 0.1)
        .attr("cy", 2);

    nodeGroup.append("circle")
      .attr("r", 25)
      .attr("fill", d => {
        if (state.path.includes(d.id)) return "#10b981"; // Final Path Green
        if (state.currentNode === d.id) return "#f59e0b"; // Current Processing Orange
        if (state.currentNeighbor === d.id) return "#3b82f6"; // Neighbor Check Blue
        if (state.visited.includes(d.id)) return "#cbd5e1"; // Visited Gray
        return "white";
      })
      .attr("stroke", d => {
        if (state.path.includes(d.id)) return "#047857";
        if (state.currentNode === d.id) return "#b45309";
        if (state.currentNeighbor === d.id) return "#1d4ed8";
        if (state.visited.includes(d.id)) return "#94a3b8";
        return "#64748b";
      })
      .attr("stroke-width", 3);

    // Node Labels
    nodeGroup.append("text")
      .attr("dy", ".35em")
      .attr("text-anchor", "middle")
      .text(d => d.id)
      .attr("font-weight", "bold")
      .attr("font-size", "16px")
      .attr("fill", d => {
         if (state.visited.includes(d.id) && !state.path.includes(d.id) && state.currentNode !== d.id && state.currentNeighbor !== d.id) return "#475569";
         if (state.path.includes(d.id) || state.currentNode === d.id || state.currentNeighbor === d.id) return "white";
         return "#1e293b";
      });

    // Distance Labels (Badge style above node)
    const badgeGroup = nodeGroup.append("g")
        .attr("transform", "translate(0, -38)");
    
    badgeGroup.append("rect")
        .attr("x", -18)
        .attr("y", -10)
        .attr("width", 36)
        .attr("height", 20)
        .attr("rx", 10)
        .attr("fill", "#ef4444");

    badgeGroup.append("text")
      .attr("dy", 4)
      .attr("text-anchor", "middle")
      .text(d => {
        const dist = state.distances[d.id];
        return dist === Infinity ? "∞" : dist;
      })
      .attr("fill", "white")
      .attr("font-size", "12px")
      .attr("font-weight", "bold");

  }, [data, state]);

  return (
    <div className="w-full h-auto bg-white rounded-xl overflow-visible flex justify-center items-center">
      <svg 
        ref={svgRef} 
        viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto max-h-[500px]"
        style={{ minWidth: '300px' }}
      ></svg>
    </div>
  );
};

export default GraphViz;