'use client';

import { useState } from 'react';
import useSWR from 'swr';
import Graph from '@/components/Graph';
import ControlPanel from '@/components/ControlPanel';
import RoutingOutput from '@/components/RoutingOutput';
import PlanningPanel from '@/components/PlanningPanel';
import { MeshState, PacketResult, PlannedMeshModification } from '@/lib/node';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function Home() {
  const { data: mesh, mutate } = useSWR<MeshState>('/api/nodes', fetcher, {
    refreshInterval: 1000,
  });

  const [routingResults, setRoutingResults] = useState<PacketResult[]>([]);
  const [highlightPath, setHighlightPath] = useState<string[]>([]);
  const [previewMesh, setPreviewMesh] = useState<MeshState | null>(null);

  const handleSendPacket = async (source: string, target: string) => {
    const response = await fetch('/api/packet', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ source, target }),
    });

    const result = await response.json();
    setRoutingResults((prev) => [result, ...prev].slice(0, 10));
    setHighlightPath(result.path);
  };

  const handleKillNode = async (nodeId: string) => {
    await fetch('/api/kill', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nodeId }),
    });
    mutate();
  };

  const handleRestoreNode = async (nodeId: string) => {
    await fetch('/api/restore', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nodeId }),
    });
    mutate();
  };

  const handleReset = async () => {
    await fetch('/api/reset', { method: 'POST' });
    setRoutingResults([]);
    setHighlightPath([]);
    setPreviewMesh(null);
    mutate();
  };

  const handlePreview = async (plan: PlannedMeshModification) => {
    const response = await fetch('/api/plan/preview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(plan),
    });

    const preview = await response.json();
    setPreviewMesh(preview);
  };

  const handleCommit = async (plan: PlannedMeshModification) => {
    await fetch('/api/plan/commit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(plan),
    });
    setPreviewMesh(null);
    mutate();
  };

  if (!mesh) {
    return (
      <div style={{ padding: '20px', color: '#fff', backgroundColor: '#111827', minHeight: '100vh' }}>
        Loading...
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', backgroundColor: '#111827', minHeight: '100vh', color: '#fff' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '30px', textAlign: 'center' }}>
        Orion Mesh Network Simulator
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '15px' }}>
            {previewMesh ? 'Preview Mode' : 'Network Graph'}
          </h2>
          <Graph mesh={previewMesh || mesh} highlightPath={highlightPath} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <ControlPanel
            mesh={mesh}
            onSendPacket={handleSendPacket}
            onKillNode={handleKillNode}
            onRestoreNode={handleRestoreNode}
            onReset={handleReset}
          />

          <RoutingOutput results={routingResults} />
        </div>
      </div>

      <div>
        <PlanningPanel onPreview={handlePreview} onCommit={handleCommit} />
      </div>
    </div>
  );
}
