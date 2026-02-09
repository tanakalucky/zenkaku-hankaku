import { Checkbox } from "@/shared/ui/Checkbox";
import { Label } from "@/shared/ui/Label";
import type { ConversionCategory } from "@/shared/lib/converter";

interface ConversionOptionsProps {
  enabledCategories: Set<ConversionCategory>;
  onToggle: (category: ConversionCategory) => void;
}

const CATEGORY_LABELS: { category: ConversionCategory; label: string }[] = [
  { category: "letters", label: "英字" },
  { category: "numbers", label: "数字" },
  { category: "katakana", label: "カタカナ" },
  { category: "symbols", label: "記号・スペース" },
];

export function ConversionOptions({ enabledCategories, onToggle }: ConversionOptionsProps) {
  return (
    <div className="flex flex-wrap gap-4">
      {CATEGORY_LABELS.map(({ category, label }) => (
        <div key={category} className="flex items-center gap-2">
          <Checkbox
            id={`category-${category}`}
            checked={enabledCategories.has(category)}
            onCheckedChange={() => onToggle(category)}
          />
          <Label htmlFor={`category-${category}`} className="cursor-pointer select-none text-sm">
            {label}
          </Label>
        </div>
      ))}
    </div>
  );
}
