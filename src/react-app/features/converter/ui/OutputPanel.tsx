import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpDown, Check, Copy } from "lucide-react";
import { Button } from "@/shared/ui/Button";
import { Textarea } from "@/shared/ui/Textarea";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/shared/ui/Tooltip";

interface OutputPanelProps {
  outputText: string;
  onCopy: () => Promise<void>;
  onSwap: () => void;
}

export function OutputPanel({ outputText, onCopy, onSwap }: OutputPanelProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = useCallback(async () => {
    await onCopy();
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  }, [onCopy]);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">変換結果</span>
        <div className="flex gap-1">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon-sm" onClick={onSwap}>
                  <ArrowUpDown className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>入出力を入れ替え</TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon-sm" onClick={handleCopy}>
                  {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>{copied ? "コピーしました" : "コピー"}</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
      <Textarea value={outputText} readOnly rows={6} className="resize-none" />
    </div>
  );
}
