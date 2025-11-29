import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "./ui/input";
import { useState } from "react";
import type { PriceTriggerMetadata } from "@/nodes/triggers/PriceTrigger";
import type { TimerNodeMetadata } from "@/nodes/triggers/Timer";
import type { TradingMedadata } from "@/nodes/actions/Lighter";

export type NodeKind =
  | "price-trigger"
  | "timer-trigger"
  | "hyperliquid"
  | "backpack"
  | "lighter";
export type NodeMetadata = any;

const SUPPORTED_ASSETS = ["BTC", "SOL", "ETH"];

const SUPPORTED_ACTIONS = [
  {
    id: "hyperliquid",
    title: "Hyperliquid",
    description: "Place a trade on hyperliquid",
  },
  {
    id: "lighter",
    title: "Lighter",
    description: "Place a trade on lighter",
  },
  {
    id: "backpack",
    title: "Backpack",
    description: "Place a trade on backpack",
  },
];
export const ActionSheet = ({
  onSelect,
}: {
  onSelect: (kind: NodeKind, metadata: NodeMetadata) => void;
}) => {
  const [metadata, setmetadata] = useState<TradingMedadata | {}>({});
  const [selectedAction, setselectedAction] = useState(SUPPORTED_ACTIONS[0].id);

  return (
    <Sheet>
      <SheetTrigger>Select Action</SheetTrigger>

      <SheetContent>
        <SheetHeader>
          <SheetTitle>Select Action Type</SheetTitle>
          <SheetDescription>
            Choose what type of Action you want to add.
          </SheetDescription>
        </SheetHeader>

        <Select value={selectedAction} onValueChange={setselectedAction}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a trigger" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {SUPPORTED_ACTIONS.map(({ id, title }) => (
                <SelectItem key={id} value={id}>
                  {title}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        {(selectedAction === "lighter" ||
          selectedAction === "hyperliquid" ||
          selectedAction === "backpack") && (
          <div>
            <div>Type</div>
            <Select
              value={metadata?.type}
              onValueChange={(value) =>
                setmetadata((metadata) => ({
                  ...metadata,
                  type: value,
                }))
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a type" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="long">LONG</SelectItem>
                  <SelectItem value="short">SHORT</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            <div>Symbol</div>
            <Select
              value={metadata?.symbol}
              onValueChange={(value) =>
                setmetadata((metadata) => ({
                  ...metadata,
                  symbol: value,
                }))
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select an asset" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {SUPPORTED_ASSETS.map((asset) => (
                    <SelectItem key={asset} value={asset}>
                      {asset}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <div>Quantity</div>
            <Input
              value={metadata.qty}
              onChange={(e) =>
                setmetadata((metadata) => ({
                  ...metadata,
                  qty: e.target.value,
                }))
              }
            ></Input>
          </div>
        )}
        {selectedAction === "timer-trigger" && (
          <div>
            Number of seconds after which to run this timer
            <Input
              value={metadata.time}
              onChange={(e) =>
                setmetadata((metadata) => ({
                  ...metadata,
                  time: Number(e.target.value),
                }))
              }
            ></Input>
          </div>
        )}
        {/* ADD: Footer with Save */}
        <div className="mt-4 flex justify-end gap-2">
          <SheetClose asChild>
            <button
              className="px-4 py-2 rounded bg-blue-500 text-black"
              onClick={() => {
                onSelect(selectedAction as NodeKind, metadata);
                console.log("Saving trigger", selectedAction);
              }}
            >
              Save
            </button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
};
