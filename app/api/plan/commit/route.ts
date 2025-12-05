import { NextRequest, NextResponse } from 'next/server';
import { getStateManager } from '@/lib/state';
import { commitPlannedModifications } from '@/lib/planning';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const state = getStateManager();
  const mesh = state.getMesh();

  const newMesh = commitPlannedModifications(mesh, body);
  state.setMesh(newMesh);

  return NextResponse.json({ success: true, mesh: newMesh });
}
