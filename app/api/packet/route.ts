import { NextRequest, NextResponse } from 'next/server';
import { getStateManager } from '@/lib/state';
import { findRoute } from '@/lib/routing';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { source, target } = body;

  if (!source || !target) {
    return NextResponse.json(
      { error: 'Source and target are required' },
      { status: 400 }
    );
  }

  const state = getStateManager();
  const mesh = state.getMesh();
  const result = findRoute(mesh, source, target);

  return NextResponse.json({
    path: result.path,
    cost: result.cost,
    timestamp: new Date().toISOString(),
  });
}
