'use client';

import { useState } from 'react';
import { PlannedMeshModification } from '@/lib/node';

interface PlanningPanelProps {
  onPreview: (plan: PlannedMeshModification) => void;
  onCommit: (plan: PlannedMeshModification) => void;
}

export default function PlanningPanel({ onPreview, onCommit }: PlanningPanelProps) {
  const [newNode, setNewNode] = useState('');
  const [linkA, setLinkA] = useState('');
  const [linkB, setLinkB] = useState('');
  const [latency, setLatency] = useState('10');
  const [removeLinkA, setRemoveLinkA] = useState('');
  const [removeLinkB, setRemoveLinkB] = useState('');

  const [plan, setPlan] = useState<PlannedMeshModification>({
    add_nodes: [],
    add_links: [],
    remove_links: [],
  });

  const addNodeToPlan = () => {
    if (newNode) {
      setPlan(prev => ({
        ...prev,
        add_nodes: [...(prev.add_nodes || []), newNode],
      }));
      setNewNode('');
    }
  };

  const addLinkToPlan = () => {
    if (linkA && linkB) {
      setPlan(prev => ({
        ...prev,
        add_links: [
          ...(prev.add_links || []),
          { a: linkA, b: linkB, latency: parseInt(latency) },
        ],
      }));
      setLinkA('');
      setLinkB('');
      setLatency('10');
    }
  };

  const removeLinkFromPlan = () => {
    if (removeLinkA && removeLinkB) {
      setPlan(prev => ({
        ...prev,
        remove_links: [...(prev.remove_links || []), { a: removeLinkA, b: removeLinkB }],
      }));
      setRemoveLinkA('');
      setRemoveLinkB('');
    }
  };

  const clearPlan = () => {
    setPlan({
      add_nodes: [],
      add_links: [],
      remove_links: [],
    });
  };

  const hasPlan =
    (plan.add_nodes && plan.add_nodes.length > 0) ||
    (plan.add_links && plan.add_links.length > 0) ||
    (plan.remove_links && plan.remove_links.length > 0);

  return (
    <div style={{ padding: '20px', backgroundColor: '#1f2937', borderRadius: '8px', color: '#fff' }}>
      <h2 style={{ marginBottom: '20px', fontSize: '20px', fontWeight: 'bold' }}>Planning Mode</h2>

      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ marginBottom: '10px', fontSize: '16px', fontWeight: '600' }}>Add Node</h3>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={newNode}
            onChange={(e) => setNewNode(e.target.value)}
            placeholder="Node ID"
            style={{
              padding: '8px',
              borderRadius: '4px',
              border: '1px solid #4b5563',
              backgroundColor: '#374151',
              color: '#fff',
              flex: 1,
            }}
          />
          <button
            onClick={addNodeToPlan}
            disabled={!newNode}
            style={{
              padding: '8px 16px',
              borderRadius: '4px',
              backgroundColor: newNode ? '#3b82f6' : '#4b5563',
              color: '#fff',
              border: 'none',
              cursor: newNode ? 'pointer' : 'not-allowed',
              fontWeight: '500',
            }}
          >
            Add to Plan
          </button>
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ marginBottom: '10px', fontSize: '16px', fontWeight: '600' }}>Add Link</h3>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <input
            type="text"
            value={linkA}
            onChange={(e) => setLinkA(e.target.value)}
            placeholder="Node A"
            style={{
              padding: '8px',
              borderRadius: '4px',
              border: '1px solid #4b5563',
              backgroundColor: '#374151',
              color: '#fff',
            }}
          />
          <input
            type="text"
            value={linkB}
            onChange={(e) => setLinkB(e.target.value)}
            placeholder="Node B"
            style={{
              padding: '8px',
              borderRadius: '4px',
              border: '1px solid #4b5563',
              backgroundColor: '#374151',
              color: '#fff',
            }}
          />
          <input
            type="number"
            value={latency}
            onChange={(e) => setLatency(e.target.value)}
            placeholder="Latency"
            style={{
              padding: '8px',
              borderRadius: '4px',
              border: '1px solid #4b5563',
              backgroundColor: '#374151',
              color: '#fff',
              width: '80px',
            }}
          />
          <button
            onClick={addLinkToPlan}
            disabled={!linkA || !linkB}
            style={{
              padding: '8px 16px',
              borderRadius: '4px',
              backgroundColor: linkA && linkB ? '#3b82f6' : '#4b5563',
              color: '#fff',
              border: 'none',
              cursor: linkA && linkB ? 'pointer' : 'not-allowed',
              fontWeight: '500',
            }}
          >
            Add to Plan
          </button>
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ marginBottom: '10px', fontSize: '16px', fontWeight: '600' }}>Remove Link</h3>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={removeLinkA}
            onChange={(e) => setRemoveLinkA(e.target.value)}
            placeholder="Node A"
            style={{
              padding: '8px',
              borderRadius: '4px',
              border: '1px solid #4b5563',
              backgroundColor: '#374151',
              color: '#fff',
            }}
          />
          <input
            type="text"
            value={removeLinkB}
            onChange={(e) => setRemoveLinkB(e.target.value)}
            placeholder="Node B"
            style={{
              padding: '8px',
              borderRadius: '4px',
              border: '1px solid #4b5563',
              backgroundColor: '#374151',
              color: '#fff',
            }}
          />
          <button
            onClick={removeLinkFromPlan}
            disabled={!removeLinkA || !removeLinkB}
            style={{
              padding: '8px 16px',
              borderRadius: '4px',
              backgroundColor: removeLinkA && removeLinkB ? '#ef4444' : '#4b5563',
              color: '#fff',
              border: 'none',
              cursor: removeLinkA && removeLinkB ? 'pointer' : 'not-allowed',
              fontWeight: '500',
            }}
          >
            Add to Plan
          </button>
        </div>
      </div>

      {hasPlan && (
        <div style={{ marginBottom: '20px', padding: '12px', backgroundColor: '#374151', borderRadius: '6px' }}>
          <h3 style={{ marginBottom: '10px', fontSize: '14px', fontWeight: '600' }}>Current Plan</h3>
          {plan.add_nodes && plan.add_nodes.length > 0 && (
            <div style={{ marginBottom: '8px', fontSize: '14px' }}>
              <strong>Add Nodes:</strong> {plan.add_nodes.join(', ')}
            </div>
          )}
          {plan.add_links && plan.add_links.length > 0 && (
            <div style={{ marginBottom: '8px', fontSize: '14px' }}>
              <strong>Add Links:</strong>{' '}
              {plan.add_links.map(l => `${l.a}-${l.b} (${l.latency}ms)`).join(', ')}
            </div>
          )}
          {plan.remove_links && plan.remove_links.length > 0 && (
            <div style={{ fontSize: '14px' }}>
              <strong>Remove Links:</strong>{' '}
              {plan.remove_links.map(l => `${l.a}-${l.b}`).join(', ')}
            </div>
          )}
        </div>
      )}

      <div style={{ display: 'flex', gap: '10px' }}>
        <button
          onClick={() => onPreview(plan)}
          disabled={!hasPlan}
          style={{
            padding: '8px 16px',
            borderRadius: '4px',
            backgroundColor: hasPlan ? '#3b82f6' : '#4b5563',
            color: '#fff',
            border: 'none',
            cursor: hasPlan ? 'pointer' : 'not-allowed',
            fontWeight: '500',
          }}
        >
          Preview Changes
        </button>

        <button
          onClick={() => {
            onCommit(plan);
            clearPlan();
          }}
          disabled={!hasPlan}
          style={{
            padding: '8px 16px',
            borderRadius: '4px',
            backgroundColor: hasPlan ? '#10b981' : '#4b5563',
            color: '#fff',
            border: 'none',
            cursor: hasPlan ? 'pointer' : 'not-allowed',
            fontWeight: '500',
          }}
        >
          Commit Changes
        </button>

        <button
          onClick={clearPlan}
          disabled={!hasPlan}
          style={{
            padding: '8px 16px',
            borderRadius: '4px',
            backgroundColor: hasPlan ? '#f59e0b' : '#4b5563',
            color: '#fff',
            border: 'none',
            cursor: hasPlan ? 'pointer' : 'not-allowed',
            fontWeight: '500',
          }}
        >
          Clear Plan
        </button>
      </div>
    </div>
  );
}
