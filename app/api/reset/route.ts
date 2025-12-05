import { NextResponse } from 'next/server';
import { getStateManager } from '@/lib/state';

export async function POST() {
  const state = getStateManager();
  state.resetMesh();

  return NextResponse.json({ success: true });
}
