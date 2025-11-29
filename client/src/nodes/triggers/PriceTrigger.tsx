import { Handle, Position } from "@xyflow/react";
export type PriceTriggerMetadata = {
  asset: string;
  price: string;
};
export default function PriceTrigger({
  data,
}: {
  data: { metadata: PriceTriggerMetadata };
}) {
  return (
    <div className="p-4 border">
      {data.metadata.asset}
      {data.metadata.price}
      <Handle type="source" position={Position.Right}></Handle>
    </div>
  );
}
