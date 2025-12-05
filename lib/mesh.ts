import { Node, Link, MeshState } from './node';

/**
 * Create a new node
 */
export function createNode(id: string, neighbors: Record<string, number> = {}): Node {
  return {
    id,
    alive: true,
    neighbors,
  };
}

/**
 * Add a bidirectional link between two nodes
 */
export function addLink(mesh: MeshState, a: string, b: string, latency: number): void {
  if (!mesh.nodes[a]) {
    mesh.nodes[a] = createNode(a);
  }
  if (!mesh.nodes[b]) {
    mesh.nodes[b] = createNode(b);
  }

  mesh.nodes[a].neighbors[b] = latency;
  mesh.nodes[b].neighbors[a] = latency;
}

/**
 * Remove a bidirectional link between two nodes
 */
export function removeLink(mesh: MeshState, a: string, b: string): void {
  if (mesh.nodes[a]) {
    delete mesh.nodes[a].neighbors[b];
  }
  if (mesh.nodes[b]) {
    delete mesh.nodes[b].neighbors[a];
  }
}

/**
 * Add a new node to the mesh
 */
export function addNode(mesh: MeshState, id: string): void {
  if (!mesh.nodes[id]) {
    mesh.nodes[id] = createNode(id);
  }
}

/**
 * Kill a node (mark as not alive)
 */
export function killNode(mesh: MeshState, id: string): void {
  if (mesh.nodes[id]) {
    mesh.nodes[id].alive = false;
  }
}

/**
 * Restore a node (mark as alive)
 */
export function restoreNode(mesh: MeshState, id: string): void {
  if (mesh.nodes[id]) {
    mesh.nodes[id].alive = true;
  }
}

/**
 * Create initial mesh with default topology
 */
export function createDefaultMesh(): MeshState {
  const mesh: MeshState = { nodes: {} };

  // Default nodes
  const nodeIds = ['A', 'B', 'C', 'D', 'E'];
  nodeIds.forEach(id => addNode(mesh, id));

  // Default links
  addLink(mesh, 'A', 'B', 10);
  addLink(mesh, 'B', 'C', 15);
  addLink(mesh, 'C', 'D', 20);
  addLink(mesh, 'A', 'E', 30);
  addLink(mesh, 'E', 'D', 10);

  return mesh;
}

/**
 * Deep clone a mesh state
 */
export function cloneMesh(mesh: MeshState): MeshState {
  return {
    nodes: Object.fromEntries(
      Object.entries(mesh.nodes).map(([id, node]) => [
        id,
        {
          id: node.id,
          alive: node.alive,
          neighbors: { ...node.neighbors },
        },
      ])
    ),
  };
}
