# Orion Mesh Network Simulator

A fully interactive mesh-network simulator with graph visualization, survivable routing, node failures, and a planning mode for pre-simulation reasoning.

## Features

- **Interactive Graph Visualization**: Real-time visualization of mesh network topology using vis-network
- **Survivable Routing**: Cost-based DFS routing algorithm that finds optimal paths considering latency and hop count
- **Node Failure Simulation**: Kill and revive nodes to test network resilience
- **Planning Mode**: Stage hypothetical network changes and preview routing outcomes before applying them
- **Real-time Updates**: Live graph updates using SWR for efficient data fetching

## Tech Stack

- **Frontend**: Next.js 14 with TypeScript, App Router
- **Visualization**: vis-network for interactive graph rendering
- **State Management**: SWR for client-side data fetching and caching
- **Backend**: Next.js API Routes (Vercel Serverless Functions)
- **Deployment**: Optimized for Vercel

## Getting Started

APP HOSTED ON: https://orion-mesh-75r5kt9cw-andrewterebeys-projects.vercel.app/


### Prerequisites

- Node.js 18+ installed

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
orion-mesh/
├── app/
│   ├── api/              # API routes (serverless functions)
│   │   ├── nodes/        # Get mesh state
│   │   ├── route/        # Find route between nodes
│   │   ├── packet/       # Simulate packet transmission
│   │   ├── kill/         # Kill a node
│   │   ├── restore/      # Restore a node
│   │   ├── reset/        # Reset simulation
│   │   └── plan/         # Planning mode endpoints
│   ├── page.tsx          # Main application page
│   └── layout.tsx        # Root layout
├── components/           # React components
│   ├── Graph.tsx         # Network visualization
│   ├── ControlPanel.tsx  # Network controls
│   ├── RoutingOutput.tsx # Routing results display
│   └── PlanningPanel.tsx # Planning mode UI
├── lib/                  # Backend logic
│   ├── node.ts          # Type definitions
│   ├── mesh.ts          # Mesh network operations
│   ├── state.ts         # Global state management
│   ├── routing.ts       # Routing algorithm
│   └── planning.ts      # Planning mode logic
└── package.json
```

## Usage

### Control Panel

- **Send Packet**: Select source and destination nodes to simulate packet transmission
- **Kill Node**: Mark a node as failed to test network resilience
- **Revive Node**: Restore a failed node
- **Reset Simulation**: Return to default network topology

### Planning Mode

1. **Add Node**: Stage new nodes to be added to the network
2. **Add Link**: Plan new connections between nodes with custom latency
3. **Remove Link**: Plan to remove existing connections
4. **Preview Changes**: See how planned changes affect the network without applying them
5. **Commit Changes**: Apply all staged modifications to the live network
6. **Clear Plan**: Discard all staged changes

### Routing Algorithm

The simulator uses a cost-based depth-first search (DFS) algorithm:
- **Cost Function**: `latency + hop_count`
- **Features**: Finds optimal paths while avoiding dead nodes
- **Visualization**: Successful routes are highlighted in blue on the graph

## Default Network Topology

The simulator starts with a 5-node mesh network:

- **Nodes**: A, B, C, D, E
- **Links**:
  - A ↔ B (10ms)
  - B ↔ C (15ms)
  - C ↔ D (20ms)
  - A ↔ E (30ms)
  - E ↔ D (10ms)

## Deployment

This project is optimized for Vercel deployment:

1. Push to GitHub
2. Import project to Vercel
3. Deploy (no additional configuration needed)

## API Endpoints

- `GET /api/nodes` - Get current mesh state
- `POST /api/route` - Find route between nodes
- `POST /api/packet` - Simulate packet transmission
- `POST /api/kill` - Kill a node
- `POST /api/restore` - Restore a node
- `POST /api/reset` - Reset to default topology
- `POST /api/plan/preview` - Preview planned modifications
- `POST /api/plan/commit` - Commit planned modifications
