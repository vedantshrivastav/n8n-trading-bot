import { Handle, Position } from "@xyflow/react";
export type TimerNodeMetadata = {
  time: number;
};
export default function Timer({
  data,
}: {
  data: { metadata: TimerNodeMetadata };
}) {
  return (
    <div className="p-4 border">
      Every {data.metadata.time / 3600} seconds
      <Handle type="source" position={Position.Right}></Handle>
    </div>
  );
}
