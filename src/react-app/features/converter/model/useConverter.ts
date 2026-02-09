import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";
import { convert } from "@/shared/lib/converter";
import type { ConversionCategory, ConversionDirection } from "@/shared/lib/converter";

const ALL_CATEGORIES: ConversionCategory[] = ["letters", "numbers", "katakana", "symbols"];

export function useConverter() {
  const [inputText, setInputText] = useState("");
  const [direction, setDirection] = useState<ConversionDirection>("toHankaku");
  const [enabledCategories, setEnabledCategories] = useState<Set<ConversionCategory>>(
    () => new Set(ALL_CATEGORIES),
  );

  const outputText = useMemo(
    () => convert(inputText, direction, [...enabledCategories]),
    [inputText, direction, enabledCategories],
  );

  const toggleDirection = useCallback((newDirection: ConversionDirection) => {
    setDirection(newDirection);
  }, []);

  const toggleCategory = useCallback((category: ConversionCategory) => {
    setEnabledCategories((prev) => {
      const next = new Set(prev);
      if (next.has(category)) {
        next.delete(category);
      } else {
        next.add(category);
      }
      return next;
    });
  }, []);

  const swap = useCallback(() => {
    setInputText(outputText);
    setDirection((prev) => (prev === "toHankaku" ? "toZenkaku" : "toHankaku"));
  }, [outputText]);

  const copyOutput = useCallback(async () => {
    await navigator.clipboard.writeText(outputText);
    toast.success("コピーしました");
  }, [outputText]);

  return {
    inputText,
    setInputText,
    direction,
    toggleDirection,
    enabledCategories,
    toggleCategory,
    outputText,
    swap,
    copyOutput,
  } as const;
}
