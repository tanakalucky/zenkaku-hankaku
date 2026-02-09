import { describe, expect, it } from "vitest";
import { convert } from "./convert";
import type { ConversionCategory } from "./types";

const ALL_CATEGORIES: ConversionCategory[] = ["letters", "numbers", "katakana", "symbols"];

describe("convert", () => {
  describe("toHankaku (全角→半角)", () => {
    it("英字を変換する", () => {
      expect(convert("Ａｂｃ", "toHankaku", ALL_CATEGORIES)).toBe("Abc");
      expect(convert("ＡＢＣＤＥ", "toHankaku", ALL_CATEGORIES)).toBe("ABCDE");
      expect(convert("ａｂｃｄｅ", "toHankaku", ALL_CATEGORIES)).toBe("abcde");
    });

    it("数字を変換する", () => {
      expect(convert("０１２３４５６７８９", "toHankaku", ALL_CATEGORIES)).toBe("0123456789");
    });

    it("記号を変換する", () => {
      expect(convert("！＠＃＄％", "toHankaku", ALL_CATEGORIES)).toBe("!@#$%");
      expect(convert("（）＋＝", "toHankaku", ALL_CATEGORIES)).toBe("()+=");
    });

    it("全角スペースを変換する", () => {
      expect(convert("　", "toHankaku", ALL_CATEGORIES)).toBe(" ");
      expect(convert("ａ　ｂ", "toHankaku", ALL_CATEGORIES)).toBe("a b");
    });

    it("基本カタカナを変換する", () => {
      expect(convert("アイウエオ", "toHankaku", ALL_CATEGORIES)).toBe("ｱｲｳｴｵ");
      expect(convert("カキクケコ", "toHankaku", ALL_CATEGORIES)).toBe("ｶｷｸｹｺ");
      expect(convert("サシスセソ", "toHankaku", ALL_CATEGORIES)).toBe("ｻｼｽｾｿ");
      expect(convert("タチツテト", "toHankaku", ALL_CATEGORIES)).toBe("ﾀﾁﾂﾃﾄ");
      expect(convert("ナニヌネノ", "toHankaku", ALL_CATEGORIES)).toBe("ﾅﾆﾇﾈﾉ");
      expect(convert("ハヒフヘホ", "toHankaku", ALL_CATEGORIES)).toBe("ﾊﾋﾌﾍﾎ");
      expect(convert("マミムメモ", "toHankaku", ALL_CATEGORIES)).toBe("ﾏﾐﾑﾒﾓ");
      expect(convert("ヤユヨ", "toHankaku", ALL_CATEGORIES)).toBe("ﾔﾕﾖ");
      expect(convert("ラリルレロ", "toHankaku", ALL_CATEGORIES)).toBe("ﾗﾘﾙﾚﾛ");
      expect(convert("ワヲン", "toHankaku", ALL_CATEGORIES)).toBe("ﾜｦﾝ");
    });

    it("小文字カタカナを変換する", () => {
      expect(convert("ァィゥェォ", "toHankaku", ALL_CATEGORIES)).toBe("ｧｨｩｪｫ");
      expect(convert("ッャュョ", "toHankaku", ALL_CATEGORIES)).toBe("ｯｬｭｮ");
    });

    it("濁点付きカタカナを変換する", () => {
      expect(convert("ガギグゲゴ", "toHankaku", ALL_CATEGORIES)).toBe("ｶﾞｷﾞｸﾞｹﾞｺﾞ");
      expect(convert("ザジズゼゾ", "toHankaku", ALL_CATEGORIES)).toBe("ｻﾞｼﾞｽﾞｾﾞｿﾞ");
      expect(convert("ダヂヅデド", "toHankaku", ALL_CATEGORIES)).toBe("ﾀﾞﾁﾞﾂﾞﾃﾞﾄﾞ");
      expect(convert("バビブベボ", "toHankaku", ALL_CATEGORIES)).toBe("ﾊﾞﾋﾞﾌﾞﾍﾞﾎﾞ");
    });

    it("半濁点付きカタカナを変換する", () => {
      expect(convert("パピプペポ", "toHankaku", ALL_CATEGORIES)).toBe("ﾊﾟﾋﾟﾌﾟﾍﾟﾎﾟ");
    });

    it("ヴを変換する", () => {
      expect(convert("ヴ", "toHankaku", ALL_CATEGORIES)).toBe("ｳﾞ");
    });

    it("長音・中黒を変換する", () => {
      expect(convert("ー", "toHankaku", ALL_CATEGORIES)).toBe("ｰ");
      expect(convert("・", "toHankaku", ALL_CATEGORIES)).toBe("･");
    });
  });

  describe("toZenkaku (半角→全角)", () => {
    it("英字を変換する", () => {
      expect(convert("Abc", "toZenkaku", ALL_CATEGORIES)).toBe("Ａｂｃ");
      expect(convert("ABCDE", "toZenkaku", ALL_CATEGORIES)).toBe("ＡＢＣＤＥ");
      expect(convert("abcde", "toZenkaku", ALL_CATEGORIES)).toBe("ａｂｃｄｅ");
    });

    it("数字を変換する", () => {
      expect(convert("0123456789", "toZenkaku", ALL_CATEGORIES)).toBe("０１２３４５６７８９");
    });

    it("記号を変換する", () => {
      expect(convert("!@#$%", "toZenkaku", ALL_CATEGORIES)).toBe("！＠＃＄％");
      expect(convert("()+=", "toZenkaku", ALL_CATEGORIES)).toBe("（）＋＝");
    });

    it("半角スペースを変換する", () => {
      expect(convert(" ", "toZenkaku", ALL_CATEGORIES)).toBe("　");
    });

    it("基本カタカナを変換する", () => {
      expect(convert("ｱｲｳｴｵ", "toZenkaku", ALL_CATEGORIES)).toBe("アイウエオ");
      expect(convert("ｶｷｸｹｺ", "toZenkaku", ALL_CATEGORIES)).toBe("カキクケコ");
    });

    it("濁点付き半角カタカナを結合する", () => {
      expect(convert("ｶﾞｷﾞｸﾞｹﾞｺﾞ", "toZenkaku", ALL_CATEGORIES)).toBe("ガギグゲゴ");
      expect(convert("ｻﾞｼﾞｽﾞｾﾞｿﾞ", "toZenkaku", ALL_CATEGORIES)).toBe("ザジズゼゾ");
      expect(convert("ﾀﾞﾁﾞﾂﾞﾃﾞﾄﾞ", "toZenkaku", ALL_CATEGORIES)).toBe("ダヂヅデド");
      expect(convert("ﾊﾞﾋﾞﾌﾞﾍﾞﾎﾞ", "toZenkaku", ALL_CATEGORIES)).toBe("バビブベボ");
    });

    it("半濁点付き半角カタカナを結合する", () => {
      expect(convert("ﾊﾟﾋﾟﾌﾟﾍﾟﾎﾟ", "toZenkaku", ALL_CATEGORIES)).toBe("パピプペポ");
    });

    it("ｳﾞをヴに変換する", () => {
      expect(convert("ｳﾞ", "toZenkaku", ALL_CATEGORIES)).toBe("ヴ");
    });

    it("小文字カタカナを変換する", () => {
      expect(convert("ｧｨｩｪｫ", "toZenkaku", ALL_CATEGORIES)).toBe("ァィゥェォ");
      expect(convert("ｯｬｭｮ", "toZenkaku", ALL_CATEGORIES)).toBe("ッャュョ");
    });
  });

  describe("カテゴリ選択的変換", () => {
    it("英字のみONで数字はそのまま", () => {
      expect(convert("Ａ１Ｂ２", "toHankaku", ["letters"])).toBe("A１B２");
    });

    it("数字のみONで英字はそのまま", () => {
      expect(convert("Ａ１Ｂ２", "toHankaku", ["numbers"])).toBe("Ａ1Ｂ2");
    });

    it("カタカナのみONで英数字はそのまま", () => {
      expect(convert("アＡ１", "toHankaku", ["katakana"])).toBe("ｱＡ１");
    });

    it("記号のみONで英数字・カタカナはそのまま", () => {
      expect(convert("！Ａ１ア　", "toHankaku", ["symbols"])).toBe("!Ａ１ア ");
    });

    it("複数カテゴリON", () => {
      expect(convert("Ａ１！", "toHankaku", ["letters", "numbers"])).toBe("A1！");
    });
  });

  describe("エッジケース", () => {
    it("空文字列を返す", () => {
      expect(convert("", "toHankaku", ALL_CATEGORIES)).toBe("");
      expect(convert("", "toZenkaku", ALL_CATEGORIES)).toBe("");
    });

    it("カテゴリ未選択の場合はそのまま返す", () => {
      expect(convert("ＡＢＣ", "toHankaku", [])).toBe("ＡＢＣ");
      expect(convert("ABC", "toZenkaku", [])).toBe("ABC");
    });

    it("ひらがなはパススルーする", () => {
      expect(convert("あいうえお", "toHankaku", ALL_CATEGORIES)).toBe("あいうえお");
      expect(convert("あいうえお", "toZenkaku", ALL_CATEGORIES)).toBe("あいうえお");
    });

    it("漢字はパススルーする", () => {
      expect(convert("漢字変換", "toHankaku", ALL_CATEGORIES)).toBe("漢字変換");
      expect(convert("漢字変換", "toZenkaku", ALL_CATEGORIES)).toBe("漢字変換");
    });

    it("絵文字はパススルーする", () => {
      expect(convert("😀🎉", "toHankaku", ALL_CATEGORIES)).toBe("😀🎉");
      expect(convert("😀🎉", "toZenkaku", ALL_CATEGORIES)).toBe("😀🎉");
    });

    it("混在文字列を正しく変換する", () => {
      expect(convert("Ａ１ア漢字あ！", "toHankaku", ALL_CATEGORIES)).toBe("A1ｱ漢字あ!");
    });
  });

  describe("ラウンドトリップ", () => {
    it("英字のラウンドトリップ", () => {
      const original = "ＡＢＣｄｅｆ";
      const hankaku = convert(original, "toHankaku", ALL_CATEGORIES);
      const roundTrip = convert(hankaku, "toZenkaku", ALL_CATEGORIES);
      expect(roundTrip).toBe(original);
    });

    it("数字のラウンドトリップ", () => {
      const original = "０１２３";
      const hankaku = convert(original, "toHankaku", ALL_CATEGORIES);
      const roundTrip = convert(hankaku, "toZenkaku", ALL_CATEGORIES);
      expect(roundTrip).toBe(original);
    });

    it("カタカナのラウンドトリップ（濁点含む）", () => {
      const original = "アガサザタダナハバパマヤラワヲンヴ";
      const hankaku = convert(original, "toHankaku", ALL_CATEGORIES);
      const roundTrip = convert(hankaku, "toZenkaku", ALL_CATEGORIES);
      expect(roundTrip).toBe(original);
    });

    it("小文字カタカナのラウンドトリップ", () => {
      const original = "ァィゥェォッャュョ";
      const hankaku = convert(original, "toHankaku", ALL_CATEGORIES);
      const roundTrip = convert(hankaku, "toZenkaku", ALL_CATEGORIES);
      expect(roundTrip).toBe(original);
    });

    it("記号のラウンドトリップ", () => {
      const original = "！＠＃＄％";
      const hankaku = convert(original, "toHankaku", ALL_CATEGORIES);
      const roundTrip = convert(hankaku, "toZenkaku", ALL_CATEGORIES);
      expect(roundTrip).toBe(original);
    });
  });
});
