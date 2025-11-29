// import { SUPPORTED_ASSETS } from "@/components/TriggerSheet";
import { Handle, Position } from "@xyflow/react";
import type { TradingMedadata } from "./Lighter";
export function HyperLiquid({
  data,
}: {
  data: {
    metadata: TradingMedadata;
  };
}) {
  return (
    <div className="p-4 border">
      HyperLiquid Trade
      <div>{data.metadata.type}</div>
      <div>{data.metadata.qty}</div>
      <div>{data.metadata.symbol}</div>
      <Handle type="source" position={Position.Right}></Handle>
      <Handle type="target" position={Position.Left}></Handle>
    </div>
  );
}
