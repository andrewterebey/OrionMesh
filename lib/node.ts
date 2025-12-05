/**
 * Core Node interface for mesh network
 */
export interface Node {
  id: string;
  alive: boolean;
  neighbors: Record<string, number>; // neighbor id -> latency
}

/**
 * Link between two nodes
 */
export interface Link {
  a: string;
  b: string;
  latency: number;
}

/**
 * Planned modifications to the mesh
 */
export interface PlannedMeshModification {
  add_nodes?: string[];
  add_links?: Link[];
  remove_links?: Array<{ a: string; b: string }>;
}

/**
 * Routing result
 */
export interface RoutingResult {
  path: string[];
  cost: number;
  found: boolean;
}

/**
 * Packet simulation result
 */
export interface PacketResult {
  path: string[];
  cost: number;
  timestamp: string;
}

/**
 * Mesh network state
 */
export interface MeshState {
  nodes: Record<string, Node>;
}
