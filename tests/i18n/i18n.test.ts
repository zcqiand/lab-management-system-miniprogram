import { describe, expect, it } from "vitest";
import {
  DEFAULT_LOCALE,
  LANGUAGE_NAMES,
  LOCALES,
  MESSAGES,
  formatMessage,
  isLocale,
  translate,
  type Locale,
  type MessageKey,
} from "../../src/i18n/messages";
import {
  LOCALE_STORAGE_KEY,
  createLocaleStore,
  type LocaleStorage,
} from "../../src/i18n/locale-store";

function memoryStorage(): LocaleStorage & { raw: Map<string, string> } {
  const raw = new Map<string, string>();
  return {
    raw,
    get: (key) => raw.get(key),
    set: (key, value) => {
      raw.set(key, value);
    },
    remove: (key) => {
      raw.delete(key);
    },
  };
}

function placeholders(template: string): string[] {
  return [...template.matchAll(/\{(\w+)\}/g)].map((m) => m[1]!).sort();
}

describe("i18n kernel（六语）", () => {
  it("LOCALES 固定六语顺序，默认 zh-CN，语言原生名齐全", () => {
    expect([...LOCALES]).toEqual(["zh-CN", "zh-TW", "en", "ja", "de", "es"]);
    expect(DEFAULT_LOCALE).toBe("zh-CN");
    expect(LANGUAGE_NAMES).toEqual({
      "zh-CN": "简体中文",
      "zh-TW": "繁體中文",
      en: "English",
      ja: "日本語",
      de: "Deutsch",
      es: "Español",
    });
  });

  it("isLocale 只接受六语白名单", () => {
    for (const code of LOCALES) {
      expect(isLocale(code)).toBe(true);
    }
    expect(isLocale("fr")).toBe(false);
    expect(isLocale("")).toBe(false);
    expect(isLocale(null)).toBe(false);
  });

  it("六语键集合与占位符集合完全一致", () => {
    const baseKeys = Object.keys(MESSAGES["zh-CN"]).sort();
    for (const locale of LOCALES) {
      const keys = Object.keys(MESSAGES[locale]).sort();
      expect(keys).toEqual(baseKeys);
      for (const key of baseKeys as MessageKey[]) {
        expect(placeholders(MESSAGES[locale][key])).toEqual(
          placeholders(MESSAGES["zh-CN"][key]),
        );
      }
    }
  });

  it("translate 替换占位符；未知 key 回退 zh-CN，两边都缺返回 key 本身", () => {
    expect(translate("en", "language.current", { label: "English" })).toBe(
      "Language: English",
    );
    expect(translate("ja", "login.title", { clientId: "lab-demo" })).toBe(
      "ログイン（lab-demo）",
    );
    expect(translate("zh-TW", "does.not.exist")).toBe("does.not.exist");
    expect(formatMessage("A {x} B {y}", { x: 1 })).toBe("A 1 B {y}");
  });

  it("六语语言标签互不相同（便于测试与人眼辨认）", () => {
    const labels = LOCALES.map((locale) =>
      translate(locale, "language.current", { label: LANGUAGE_NAMES[locale] }),
    );
    expect(new Set(labels).size).toBe(LOCALES.length);
  });
});

describe("LocaleStore（Taro storage 缝 + 内存实现）", () => {
  it("无存储值时 hydrate 返回默认 zh-CN", () => {
    const store = createLocaleStore(memoryStorage());
    expect(store.hydrate()).toBe("zh-CN");
  });

  it("select 写入持久化；重新 hydrate 读回所选语言", () => {
    const storage = memoryStorage();
    const first = createLocaleStore(storage);
    first.select("en");
    expect(storage.raw.get(LOCALE_STORAGE_KEY)).toBe("en");
    const second = createLocaleStore(storage);
    expect(second.hydrate()).toBe("en");
  });

  it("非法存储值自愈清除并回默认 zh-CN", () => {
    const storage = memoryStorage();
    storage.set(LOCALE_STORAGE_KEY, "fr");
    const store = createLocaleStore(storage);
    expect(store.hydrate()).toBe("zh-CN");
    expect(storage.raw.has(LOCALE_STORAGE_KEY)).toBe(false);
  });

  it("select 非法 locale fail-fast（不写存储）", () => {
    const storage = memoryStorage();
    const store = createLocaleStore(storage);
    expect(() => store.select("fr" as Locale)).toThrow(/未知语言/);
    expect(storage.raw.has(LOCALE_STORAGE_KEY)).toBe(false);
  });
});
