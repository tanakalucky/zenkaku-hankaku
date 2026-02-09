import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/Card";
import { Textarea } from "@/shared/ui/Textarea";
import { useConverter } from "../model/useConverter";
import { ConversionOptions } from "./ConversionOptions";
import { DirectionToggle } from "./DirectionToggle";
import { OutputPanel } from "./OutputPanel";

export function ConverterPanel() {
  const {
    inputText,
    setInputText,
    direction,
    toggleDirection,
    enabledCategories,
    toggleCategory,
    outputText,
    swap,
    copyOutput,
  } = useConverter();

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="text-xl">全角半角変換</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <DirectionToggle direction={direction} onToggle={toggleDirection} />
        <ConversionOptions enabledCategories={enabledCategories} onToggle={toggleCategory} />
        <div className="space-y-2">
          <span className="text-sm font-medium">入力テキスト</span>
          <Textarea
            placeholder="変換したいテキストを入力してください"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            rows={6}
            className="resize-none"
          />
        </div>
        <OutputPanel outputText={outputText} onCopy={copyOutput} onSwap={swap} />
      </CardContent>
    </Card>
  );
}
