import type { ConversionCategory, ConversionDirection } from "./types";
import {
  ASCII_OFFSET,
  HANKAKU_DAKUTEN,
  HANKAKU_HANDAKUTEN,
  ZENKAKU_ASCII_END,
  ZENKAKU_ASCII_START,
  ZENKAKU_SPACE,
  basicKatakanaMap,
  dakutenMap,
  getHankakuAsciiCategory,
  getZenkakuAsciiCategory,
  handakutenMap,
  reverseBasicKatakanaMap,
  reverseDakutenMap,
  reverseHandakutenMap,
} from "./mappings";

/**
 * 全角⇔半角変換のコア関数
 *
 * @param input - 変換対象の文字列
 * @param direction - 変換方向（toHankaku | toZenkaku）
 * @param categories - 変換対象のカテゴリ配列
 * @returns 変換後の文字列
 */
export function convert(
  input: string,
  direction: ConversionDirection,
  categories: ConversionCategory[],
): string {
  if (categories.length === 0) return input;

  const categorySet = new Set(categories);

  if (direction === "toHankaku") {
    return toHankaku(input, categorySet);
  }
  return toZenkaku(input, categorySet);
}

function toHankaku(input: string, categories: Set<ConversionCategory>): string {
  let result = "";

  for (const char of input) {
    const codePoint = char.codePointAt(0)!;

    // 全角スペース → 半角スペース
    if (codePoint === ZENKAKU_SPACE && categories.has("symbols")) {
      result += " ";
      continue;
    }

    // 全角ASCII範囲 (！- ～)
    if (codePoint >= ZENKAKU_ASCII_START && codePoint <= ZENKAKU_ASCII_END) {
      const category = getZenkakuAsciiCategory(codePoint);
      if (category && categories.has(category)) {
        result += String.fromCodePoint(codePoint - ASCII_OFFSET);
        continue;
      }
      result += char;
      continue;
    }

    // カタカナ変換
    if (categories.has("katakana")) {
      // 濁点付き（先にチェック）
      const dakuten = dakutenMap.get(char);
      if (dakuten) {
        result += dakuten;
        continue;
      }
      // 半濁点付き
      const handakuten = handakutenMap.get(char);
      if (handakuten) {
        result += handakuten;
        continue;
      }
      // 基本カタカナ
      const basic = basicKatakanaMap.get(char);
      if (basic) {
        result += basic;
        continue;
      }
    }

    result += char;
  }

  return result;
}

function toZenkaku(input: string, categories: Set<ConversionCategory>): string {
  let result = "";
  const chars = Array.from(input);

  for (let i = 0; i < chars.length; i++) {
    const char = chars[i];
    const codePoint = char.codePointAt(0)!;

    // 半角スペース → 全角スペース
    if (codePoint === 0x20 && categories.has("symbols")) {
      result += "\u3000";
      continue;
    }

    // 半角ASCII範囲 (! - ~)
    if (codePoint >= 0x21 && codePoint <= 0x7e) {
      const category = getHankakuAsciiCategory(codePoint);
      if (category && categories.has(category)) {
        result += String.fromCodePoint(codePoint + ASCII_OFFSET);
        continue;
      }
      result += char;
      continue;
    }

    // 半角カタカナ → 全角カタカナ
    if (categories.has("katakana")) {
      const nextChar = chars[i + 1];

      // 次の文字が濁点・半濁点の場合、結合を試みる
      if (nextChar === HANKAKU_DAKUTEN) {
        const combined = char + nextChar;
        const zen = reverseDakutenMap.get(combined);
        if (zen) {
          result += zen;
          i++; // 濁点をスキップ
          continue;
        }
      }
      if (nextChar === HANKAKU_HANDAKUTEN) {
        const combined = char + nextChar;
        const zen = reverseHandakutenMap.get(combined);
        if (zen) {
          result += zen;
          i++; // 半濁点をスキップ
          continue;
        }
      }

      // 基本カタカナ
      const zen = reverseBasicKatakanaMap.get(char);
      if (zen) {
        result += zen;
        continue;
      }
    }

    result += char;
  }

  return result;
}
