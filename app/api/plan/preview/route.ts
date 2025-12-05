import { NextRequest, NextResponse } from 'next/server';
import { getStateManager } from '@/lib/state';
import { previewPlannedMesh } from '@/lib/planning';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const state = getStateManager();
  const mesh = state.getMesh();

  const previewMesh = previewPlannedMesh(mesh, body);

  return NextResponse.json(previewMesh);
}
