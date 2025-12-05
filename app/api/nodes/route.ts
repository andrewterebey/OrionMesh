import { NextResponse } from 'next/server';
import { getStateManager } from '@/lib/state';

export async function GET() {
  const state = getStateManager();
  const mesh = state.getMesh();

  return NextResponse.json(mesh);
}
