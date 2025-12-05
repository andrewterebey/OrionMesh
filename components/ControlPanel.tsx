'use client';

import { useState } from 'react';
import { MeshState } from '@/lib/node';

interface ControlPanelProps {
  mesh: MeshState;
  onSendPacket: (source: string, target: string) => void;
  onKillNode: (nodeId: string) => void;
  onRestoreNode: (nodeId: string) => void;
  onReset: () => void;
}

export default function ControlPanel({
  mesh,
  onSendPacket,
  onKillNode,
  onRestoreNode,
  onReset,
}: ControlPanelProps) {
  const [source, setSource] = useState('');
  const [target, setTarget] = useState('');
  const [selectedNode, setSelectedNode] = useState('');

  const nodeIds = Object.keys(mesh.nodes);

  return (
    <div style={{ padding: '20px', backgroundColor: '#1f2937', borderRadius: '8px', color: '#fff' }}>
      <h2 style={{ marginBottom: '20px', fontSize: '20px', fontWeight: 'bold' }}>Control Panel</h2>

      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ marginBottom: '10px', fontSize: '16px', fontWeight: '600' }}>Send Packet</h3>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <select
            value={source}
            onChange={(e) => setSource(e.target.value)}
            style={{
              padding: '8px',
              borderRadius: '4px',
              border: '1px solid #4b5563',
              backgroundColor: '#374151',
              color: '#fff',
            }}
          >
            <option value="">Select Source</option>
            {nodeIds.map(id => (
              <option key={id} value={id}>{id}</option>
            ))}
          </select>

          <select
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            style={{
              padding: '8px',
              borderRadius: '4px',
              border: '1px solid #4b5563',
              backgroundColor: '#374151',
              color: '#fff',
            }}
          >
            <option value="">Select Target</option>
            {nodeIds.map(id => (
              <option key={id} value={id}>{id}</option>
            ))}
          </select>

          <button
            onClick={() => {
              if (source && target) {
                onSendPacket(source, target);
              }
            }}
            disabled={!source || !target}
            style={{
              padding: '8px 16px',
              borderRadius: '4px',
              backgroundColor: source && target ? '#3b82f6' : '#4b5563',
              color: '#fff',
              border: 'none',
              cursor: source && target ? 'pointer' : 'not-allowed',
              fontWeight: '500',
            }}
          >
            Send Packet
          </button>
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ marginBottom: '10px', fontSize: '16px', fontWeight: '600' }}>Node Control</h3>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <select
            value={selectedNode}
            onChange={(e) => setSelectedNode(e.target.value)}
            style={{
              padding: '8px',
              borderRadius: '4px',
              border: '1px solid #4b5563',
              backgroundColor: '#374151',
              color: '#fff',
            }}
          >
            <option value="">Select Node</option>
            {nodeIds.map(id => (
              <option key={id} value={id}>{id}</option>
            ))}
          </select>

          <button
            onClick={() => {
              if (selectedNode) {
                onKillNode(selectedNode);
              }
            }}
            disabled={!selectedNode}
            style={{
              padding: '8px 16px',
              borderRadius: '4px',
              backgroundColor: selectedNode ? '#ef4444' : '#4b5563',
              color: '#fff',
              border: 'none',
              cursor: selectedNode ? 'pointer' : 'not-allowed',
              fontWeight: '500',
            }}
          >
            Kill Node
          </button>

          <button
            onClick={() => {
              if (selectedNode) {
                onRestoreNode(selectedNode);
              }
            }}
            disabled={!selectedNode}
            style={{
              padding: '8px 16px',
              borderRadius: '4px',
              backgroundColor: selectedNode ? '#10b981' : '#4b5563',
              color: '#fff',
              border: 'none',
              cursor: selectedNode ? 'pointer' : 'not-allowed',
              fontWeight: '500',
            }}
          >
            Revive Node
          </button>
        </div>
      </div>

      <div>
        <button
          onClick={onReset}
          style={{
            padding: '8px 16px',
            borderRadius: '4px',
            backgroundColor: '#f59e0b',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '500',
          }}
        >
          Reset Simulation
        </button>
      </div>
    </div>
  );
}
