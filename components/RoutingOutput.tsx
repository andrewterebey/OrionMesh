'use client';

import { PacketResult } from '@/lib/node';

interface RoutingOutputProps {
  results: PacketResult[];
}

export default function RoutingOutput({ results }: RoutingOutputProps) {
  return (
    <div style={{ padding: '20px', backgroundColor: '#1f2937', borderRadius: '8px', color: '#fff' }}>
      <h2 style={{ marginBottom: '20px', fontSize: '20px', fontWeight: 'bold' }}>Routing Output</h2>

      {results.length === 0 ? (
        <p style={{ color: '#9ca3af' }}>No packets sent yet</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {results.map((result, index) => (
            <div
              key={index}
              style={{
                padding: '12px',
                backgroundColor: '#374151',
                borderRadius: '6px',
                borderLeft: result.path.length > 0 ? '4px solid #10b981' : '4px solid #ef4444',
              }}
            >
              <div style={{ marginBottom: '8px', fontSize: '12px', color: '#9ca3af' }}>
                {new Date(result.timestamp).toLocaleTimeString()}
              </div>

              {result.path.length > 0 ? (
                <>
                  <div style={{ marginBottom: '4px' }}>
                    <strong>Path:</strong> {result.path.join(' → ')}
                  </div>
                  <div style={{ color: '#9ca3af', fontSize: '14px' }}>
                    Cost: {result.cost}
                  </div>
                </>
              ) : (
                <div style={{ color: '#ef4444' }}>
                  <strong>No route found</strong>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
