import { MeshState, PlannedMeshModification } from './node';
import { cloneMesh, addNode, addLink, removeLink } from './mesh';

/**
 * Apply planned modifications to a mesh
 * Returns a new mesh without mutating the original
 */
export function applyPlannedModifications(
  mesh: MeshState,
  plan: PlannedMeshModification
): MeshState {
  const modifiedMesh = cloneMesh(mesh);

  // Add new nodes
  if (plan.add_nodes) {
    plan.add_nodes.forEach(nodeId => {
      addNode(modifiedMesh, nodeId);
    });
  }

  // Add new links
  if (plan.add_links) {
    plan.add_links.forEach(link => {
      addLink(modifiedMesh, link.a, link.b, link.latency);
    });
  }

  // Remove links
  if (plan.remove_links) {
    plan.remove_links.forEach(link => {
      removeLink(modifiedMesh, link.a, link.b);
    });
  }

  return modifiedMesh;
}

/**
 * Preview planned modifications without committing
 * Returns the hypothetical mesh state
 */
export function previewPlannedMesh(
  mesh: MeshState,
  plan: PlannedMeshModification
): MeshState {
  return applyPlannedModifications(mesh, plan);
}

/**
 * Commit planned modifications to the actual mesh
 */
export function commitPlannedModifications(
  mesh: MeshState,
  plan: PlannedMeshModification
): MeshState {
  return applyPlannedModifications(mesh, plan);
}
