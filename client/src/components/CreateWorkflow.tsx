import { useState, useCallback } from "react";
import {
  ReactFlow,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  type Node,
  type Edge,
  type NodeChange,
  type EdgeChange,
  type Connection,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { TriggerSheet } from "./TriggerSheet";
import type { NodeKind, NodeMetadata } from "./TriggerSheet";
import PriceTrigger from "@/nodes/triggers/PriceTrigger";
import Timer from "@/nodes/triggers/Timer";
import { ActionSheet } from "./ActionSheet";
import { Lighter } from "@/nodes/actions/Lighter";
import { Backpack } from "@/nodes/actions/Backpack";
import { HyperLiquid } from "@/nodes/actions/HyperLiquid";

const NodeTypes = {
  "price-trigger": PriceTrigger,
  "timer-trigger": Timer,
  lighter: Lighter,
  backpack: Backpack,
  hyperliquid: HyperLiquid,
};
export default function CreateWorkflow() {
  // empty initial state
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [selectAction, setselectAction] = useState<{
    position: {
      x: number;
      y: number;
    };
    startingNodeId: string;
  } | null>(null);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) =>
      setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    []
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) =>
      setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    []
  );

  const onConnect = useCallback(
    (connection: Connection) =>
      setEdges((edgesSnapshot) => addEdge(connection, edgesSnapshot)),
    []
  );
  const POSITION_OFFSET = 50;
  const onConnectEnd = useCallback((params, connectionInfo) => {
    if (!connectionInfo.isValid) {
      setselectAction({
        startingNodeId: connectionInfo.fromNode.id,
        position: {
          x: connectionInfo.from.x + POSITION_OFFSET,
          y: connectionInfo.from.y + POSITION_OFFSET,
        },
      });
    }
  }, []);

  return (
    <div
      style={{
        width: "100vw",
        height: "100dvh",
        overflow: "hidden",
      }}
    >
      {!nodes.length && (
        <TriggerSheet
          onSelect={(kind: NodeKind, metadata: NodeMetadata) => {
            const newNode: Node = {
              id: crypto.randomUUID(),
              type: kind,
              position: { x: 200, y: 200 },
              data: { label: `${kind} Node`, kind, metadata },
            };

            setNodes((prev) => [...prev, newNode]);
          }}
        />
      )}
      {selectAction && (
        <ActionSheet
          onSelect={(kind: NodeKind, metadata: NodeMetadata) => {
            const id = crypto.randomUUID();
            const newNode: Node = {
              id,
              type: kind,
              position: selectAction.position,
              data: { label: `${kind} Node`, kind, metadata },
            };

            setNodes((prev) => [...prev, newNode]);
            setEdges([
              ...edges,
              {
                id: crypto.randomUUID(),
                source: selectAction.startingNodeId,
                target: id,
              },
            ]);
            setselectAction(null);
          }}
        />
      )}

      <ReactFlow
        nodes={nodes}
        nodeTypes={NodeTypes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onConnectEnd={onConnectEnd}
        fitView
      />
    </div>
  );
}
