import { MeshState, RoutingResult } from './node';

/**
 * Cost-based DFS routing algorithm
 * Cost = latency + hop_count
 */
export function findRoute(
  mesh: MeshState,
  source: string,
  target: string
): RoutingResult {
  // Check if source and target exist
  if (!mesh.nodes[source] || !mesh.nodes[target]) {
    return { path: [], cost: 0, found: false };
  }

  // Check if source is alive
  if (!mesh.nodes[source].alive) {
    return { path: [], cost: 0, found: false };
  }

  // Special case: source === target
  if (source === target) {
    return { path: [source], cost: 0, found: true };
  }

  const visited = new Set<string>();
  let bestPath: string[] = [];
  let bestCost = Infinity;

  function dfs(current: string, path: string[], totalLatency: number): void {
    // If we reached the target
    if (current === target) {
      const hopCount = path.length - 1;
      const cost = totalLatency + hopCount;

      if (cost < bestCost) {
        bestCost = cost;
        bestPath = [...path];
      }
      return;
    }

    // Mark as visited
    visited.add(current);

    // Explore neighbors
    const node = mesh.nodes[current];
    for (const [neighbor, latency] of Object.entries(node.neighbors)) {
      // Skip if neighbor is dead or already visited
      if (!mesh.nodes[neighbor]?.alive || visited.has(neighbor)) {
        continue;
      }

      // Prune paths that are already more expensive than the best found
      const hopCount = path.length;
      const currentCost = totalLatency + latency + hopCount;
      if (currentCost >= bestCost) {
        continue;
      }

      // Recurse
      dfs(neighbor, [...path, neighbor], totalLatency + latency);
    }

    // Unmark for other paths
    visited.delete(current);
  }

  // Start DFS from source
  dfs(source, [source], 0);

  if (bestPath.length > 0) {
    return { path: bestPath, cost: bestCost, found: true };
  }

  return { path: [], cost: 0, found: false };
}
