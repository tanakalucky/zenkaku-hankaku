/**
 * 全角カタカナ → 半角カタカナ マッピングテーブル
 *
 * 濁点・半濁点付き文字は半角では2文字（基本文字 + 濁点/半濁点記号）で表現される。
 * そのため、toHankaku変換時は先に濁点付きをチェックし、
 * toZenkaku変換時は先読みで結合文字を検出する必要がある。
 */

// 濁点付きカタカナ（全角1文字 → 半角2文字）
export const dakutenMap = new Map<string, string>([
  ["ガ", "ｶﾞ"],
  ["ギ", "ｷﾞ"],
  ["グ", "ｸﾞ"],
  ["ゲ", "ｹﾞ"],
  ["ゴ", "ｺﾞ"],
  ["ザ", "ｻﾞ"],
  ["ジ", "ｼﾞ"],
  ["ズ", "ｽﾞ"],
  ["ゼ", "ｾﾞ"],
  ["ゾ", "ｿﾞ"],
  ["ダ", "ﾀﾞ"],
  ["ヂ", "ﾁﾞ"],
  ["ヅ", "ﾂﾞ"],
  ["デ", "ﾃﾞ"],
  ["ド", "ﾄﾞ"],
  ["バ", "ﾊﾞ"],
  ["ビ", "ﾋﾞ"],
  ["ブ", "ﾌﾞ"],
  ["ベ", "ﾍﾞ"],
  ["ボ", "ﾎﾞ"],
  ["ヴ", "ｳﾞ"],
]);

// 半濁点付きカタカナ（全角1文字 → 半角2文字）
export const handakutenMap = new Map<string, string>([
  ["パ", "ﾊﾟ"],
  ["ピ", "ﾋﾟ"],
  ["プ", "ﾌﾟ"],
  ["ペ", "ﾍﾟ"],
  ["ポ", "ﾎﾟ"],
]);

// 基本カタカナ（全角1文字 → 半角1文字）
export const basicKatakanaMap = new Map<string, string>([
  ["ア", "ｱ"],
  ["イ", "ｲ"],
  ["ウ", "ｳ"],
  ["エ", "ｴ"],
  ["オ", "ｵ"],
  ["カ", "ｶ"],
  ["キ", "ｷ"],
  ["ク", "ｸ"],
  ["ケ", "ｹ"],
  ["コ", "ｺ"],
  ["サ", "ｻ"],
  ["シ", "ｼ"],
  ["ス", "ｽ"],
  ["セ", "ｾ"],
  ["ソ", "ｿ"],
  ["タ", "ﾀ"],
  ["チ", "ﾁ"],
  ["ツ", "ﾂ"],
  ["テ", "ﾃ"],
  ["ト", "ﾄ"],
  ["ナ", "ﾅ"],
  ["ニ", "ﾆ"],
  ["ヌ", "ﾇ"],
  ["ネ", "ﾈ"],
  ["ノ", "ﾉ"],
  ["ハ", "ﾊ"],
  ["ヒ", "ﾋ"],
  ["フ", "ﾌ"],
  ["ヘ", "ﾍ"],
  ["ホ", "ﾎ"],
  ["マ", "ﾏ"],
  ["ミ", "ﾐ"],
  ["ム", "ﾑ"],
  ["メ", "ﾒ"],
  ["モ", "ﾓ"],
  ["ヤ", "ﾔ"],
  ["ユ", "ﾕ"],
  ["ヨ", "ﾖ"],
  ["ラ", "ﾗ"],
  ["リ", "ﾘ"],
  ["ル", "ﾙ"],
  ["レ", "ﾚ"],
  ["ロ", "ﾛ"],
  ["ワ", "ﾜ"],
  ["ヲ", "ｦ"],
  ["ン", "ﾝ"],
  ["ー", "ｰ"],
  ["・", "･"],
  // 小文字カタカナ
  ["ァ", "ｧ"],
  ["ィ", "ｨ"],
  ["ゥ", "ｩ"],
  ["ェ", "ｪ"],
  ["ォ", "ｫ"],
  ["ッ", "ｯ"],
  ["ャ", "ｬ"],
  ["ュ", "ｭ"],
  ["ョ", "ｮ"],
]);

// 逆引きマップ（半角 → 全角）をビルド
// 濁点・半濁点は2文字キーなので別途処理

/** 半角カタカナ1文字 → 全角カタカナ1文字 */
export const reverseBasicKatakanaMap = new Map<string, string>();
for (const [zen, han] of basicKatakanaMap) {
  reverseBasicKatakanaMap.set(han, zen);
}

/** 半角カタカナ2文字（基本+濁点） → 全角カタカナ1文字 */
export const reverseDakutenMap = new Map<string, string>();
for (const [zen, han] of dakutenMap) {
  reverseDakutenMap.set(han, zen);
}

/** 半角カタカナ2文字（基本+半濁点） → 全角カタカナ1文字 */
export const reverseHandakutenMap = new Map<string, string>();
for (const [zen, han] of handakutenMap) {
  reverseHandakutenMap.set(han, zen);
}

// 半角濁点・半濁点記号
export const HANKAKU_DAKUTEN = "\uFF9E"; // ﾞ
export const HANKAKU_HANDAKUTEN = "\uFF9F"; // ﾟ

// 全角ASCII範囲
export const ZENKAKU_ASCII_START = 0xff01; // ！
export const ZENKAKU_ASCII_END = 0xff5e; // ～
export const ZENKAKU_SPACE = 0x3000; // 　（全角スペース）

// Unicode オフセット（全角ASCII ↔ 半角ASCII）
export const ASCII_OFFSET = 0xfee0;

/**
 * 全角ASCII文字のカテゴリ判定
 */
export function getZenkakuAsciiCategory(
  codePoint: number,
): "letters" | "numbers" | "symbols" | null {
  const hankaku = codePoint - ASCII_OFFSET;
  if (hankaku >= 0x41 && hankaku <= 0x5a) return "letters"; // A-Z
  if (hankaku >= 0x61 && hankaku <= 0x7a) return "letters"; // a-z
  if (hankaku >= 0x30 && hankaku <= 0x39) return "numbers"; // 0-9
  if (codePoint >= ZENKAKU_ASCII_START && codePoint <= ZENKAKU_ASCII_END) return "symbols";
  return null;
}

/**
 * 半角ASCII文字のカテゴリ判定
 */
export function getHankakuAsciiCategory(
  codePoint: number,
): "letters" | "numbers" | "symbols" | null {
  if (codePoint >= 0x41 && codePoint <= 0x5a) return "letters"; // A-Z
  if (codePoint >= 0x61 && codePoint <= 0x7a) return "letters"; // a-z
  if (codePoint >= 0x30 && codePoint <= 0x39) return "numbers"; // 0-9
  if (codePoint >= 0x21 && codePoint <= 0x7e) return "symbols";
  return null;
}
