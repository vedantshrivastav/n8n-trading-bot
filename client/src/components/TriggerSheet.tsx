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
export type NodeMetadata =
  | TradingMedadata
  | PriceTriggerMetadata
  | TimerNodeMetadata;

export const SUPPORTED_ASSETS = ["BTC", "SOL", "ETH"];

const SUPPORTED_TRGGERS = [
  {
    id: "timer-trigger",
    title: "timer",
    description: "Run this trigger every x seconds/minutes",
  },
  {
    id: "price-trigger",
    title: "Price",
    description:
      "Runs when the price goes above or below a certain number for an asset",
  },
];
export const TriggerSheet = ({
  onSelect,
}: {
  onSelect: (kind: NodeKind, metadata: NodeMetadata) => void;
}) => {
  const [metadata, setmetadata] = useState<
    PriceTriggerMetadata | TimerNodeMetadata
  >({
    time: 3600,
  });
  const [selectedTrigger, setselectedTrigger] = useState(
    SUPPORTED_TRGGERS[0].id
  );

  return (
    <Sheet>
      <SheetTrigger>Select Trigger</SheetTrigger>

      <SheetContent>
        <SheetHeader>
          <SheetTitle>Select Trigger Type</SheetTitle>
          <SheetDescription>
            Choose what type of trigger you want to add.
          </SheetDescription>
        </SheetHeader>

        <Select value={selectedTrigger} onValueChange={setselectedTrigger}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a trigger" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {SUPPORTED_TRGGERS.map(({ id, title }) => (
                <SelectItem key={id} value={id}>
                  {title}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        {selectedTrigger === "price-trigger" && (
          <div>
            Price :
            <Input
              type="text"
              onChange={(e) =>
                setmetadata((m) => ({
                  ...m,
                  price: e.target.value,
                }))
              }
            ></Input>
            Asset:
            <Select
              value={metadata.asset}
              onValueChange={(value) =>
                setmetadata((metadata) => ({
                  ...metadata,
                  asset: value,
                }))
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select an asset" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {SUPPORTED_ASSETS.map((id) => (
                    <SelectItem key={id} value={id}>
                      {id}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        )}
        {selectedTrigger === "timer-trigger" && (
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
                onSelect(selectedTrigger as NodeKind, metadata);
                console.log("Saving trigger", selectedTrigger);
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
