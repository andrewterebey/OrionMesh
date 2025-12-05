import { MeshState, PlannedMeshModification } from './node';
import { createDefaultMesh } from './mesh';

/**
 * Global state singleton for the mesh network
 * This persists across serverless function invocations in Vercel
 */
class MeshStateManager {
  private mesh: MeshState;
  private planningBuffer: PlannedMeshModification | null;

  constructor() {
    this.mesh = createDefaultMesh();
    this.planningBuffer = null;
  }

  getMesh(): MeshState {
    return this.mesh;
  }

  setMesh(mesh: MeshState): void {
    this.mesh = mesh;
  }

  resetMesh(): void {
    this.mesh = createDefaultMesh();
    this.planningBuffer = null;
  }

  getPlanningBuffer(): PlannedMeshModification | null {
    return this.planningBuffer;
  }

  setPlanningBuffer(plan: PlannedMeshModification | null): void {
    this.planningBuffer = plan;
  }
}

// Singleton instance
let stateManager: MeshStateManager | null = null;

export function getStateManager(): MeshStateManager {
  if (!stateManager) {
    stateManager = new MeshStateManager();
  }
  return stateManager;
}
