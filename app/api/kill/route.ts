import { NextRequest, NextResponse } from 'next/server';
import { getStateManager } from '@/lib/state';
import { killNode } from '@/lib/mesh';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { nodeId } = body;

  if (!nodeId) {
    return NextResponse.json(
      { error: 'nodeId is required' },
      { status: 400 }
    );
  }

  const state = getStateManager();
  const mesh = state.getMesh();
  killNode(mesh, nodeId);

  return NextResponse.json({ success: true, nodeId });
}
