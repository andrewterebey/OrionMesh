'use client';

import { useEffect, useRef } from 'react';
import { Network } from 'vis-network';
import { MeshState } from '@/lib/node';

interface GraphProps {
  mesh: MeshState;
  highlightPath?: string[];
}

export default function Graph({ mesh, highlightPath = [] }: GraphProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const networkRef = useRef<Network | null>(null);

  useEffect(() => {
    if (!containerRef.current || !mesh) return;

    const nodes = Object.values(mesh.nodes).map(node => ({
      id: node.id,
      label: node.id,
      color: node.alive ? '#4ade80' : '#f87171',
      font: { color: '#ffffff', size: 16 },
    }));

    const edges: Array<{
      from: string;
      to: string;
      label: string;
      color?: { color: string };
      width?: number;
    }> = [];

    const seenEdges = new Set<string>();

    Object.values(mesh.nodes).forEach(node => {
      Object.entries(node.neighbors).forEach(([neighbor, latency]) => {
        const edgeKey = [node.id, neighbor].sort().join('-');
        if (!seenEdges.has(edgeKey)) {
          seenEdges.add(edgeKey);
          edges.push({
            from: node.id,
            to: neighbor,
            label: `${latency}ms`,
          });
        }
      });
    });

    // Highlight edges in the path
    if (highlightPath.length > 1) {
      edges.forEach(edge => {
        for (let i = 0; i < highlightPath.length - 1; i++) {
          const from = highlightPath[i];
          const to = highlightPath[i + 1];
          if (
            (edge.from === from && edge.to === to) ||
            (edge.from === to && edge.to === from)
          ) {
            edge.color = { color: '#3b82f6' };
            edge.width = 3;
          }
        }
      });
    }

    const data = { nodes, edges };

    const options = {
      nodes: {
        shape: 'circle',
        size: 30,
        borderWidth: 2,
        borderWidthSelected: 4,
      },
      edges: {
        width: 2,
        color: { color: '#64748b' },
        font: { size: 12, align: 'middle' as const },
        smooth: {
          enabled: true,
          type: 'continuous',
          roundness: 0.5,
        },
      },
      physics: {
        stabilization: {
          iterations: 100,
        },
        barnesHut: {
          gravitationalConstant: -8000,
          springConstant: 0.04,
          springLength: 150,
        },
      },
      interaction: {
        hover: true,
      },
    };

    if (networkRef.current) {
      networkRef.current.destroy();
    }

    networkRef.current = new Network(containerRef.current, data, options);

    return () => {
      if (networkRef.current) {
        networkRef.current.destroy();
        networkRef.current = null;
      }
    };
  }, [mesh, highlightPath]);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '500px',
        border: '1px solid #e5e7eb',
        borderRadius: '8px',
        backgroundColor: '#1f2937',
      }}
    />
  );
}
