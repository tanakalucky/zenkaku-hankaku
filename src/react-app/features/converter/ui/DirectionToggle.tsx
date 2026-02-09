import { Button } from "@/shared/ui/Button";
import type { ConversionDirection } from "@/shared/lib/converter";

interface DirectionToggleProps {
  direction: ConversionDirection;
  onToggle: (direction: ConversionDirection) => void;
}

export function DirectionToggle({ direction, onToggle }: DirectionToggleProps) {
  return (
    <div className="flex gap-2">
      <Button
        variant={direction === "toHankaku" ? "default" : "outline"}
        onClick={() => onToggle("toHankaku")}
        className="flex-1"
      >
        全角 → 半角
      </Button>
      <Button
        variant={direction === "toZenkaku" ? "default" : "outline"}
        onClick={() => onToggle("toZenkaku")}
        className="flex-1"
      >
        半角 → 全角
      </Button>
    </div>
  );
}
