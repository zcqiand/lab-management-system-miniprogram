/**
 * 界面语言持久化 store（2026-12-26 六语登录镜像波）。
 * 存储层由调用方注入（生产 Taro storage，测试内存实现）。
 * 非法存储值自愈清除并回缺省 zh-CN；select 非法 locale fail-fast
 * （suite-hard-rules §1，禁默认值兜底）。
 */
import { DEFAULT_LOCALE, isLocale, type Locale } from "./messages";

export const LOCALE_STORAGE_KEY = "lab.locale";

export interface LocaleStorage {
  get(key: string): string | undefined;
  set(key: string, value: string): void;
  remove(key: string): void;
}

export interface LocaleStore {
  hydrate(): Locale;
  select(locale: Locale): void;
}

export function createLocaleStore(storage: LocaleStorage): LocaleStore {
  return {
    hydrate(): Locale {
      const raw = storage.get(LOCALE_STORAGE_KEY);
      if (!raw) {
        return DEFAULT_LOCALE;
      }
      if (!isLocale(raw)) {
        storage.remove(LOCALE_STORAGE_KEY);
        return DEFAULT_LOCALE;
      }
      return raw;
    },
    select(locale: Locale): void {
      if (!isLocale(locale)) {
        throw new Error(`未知语言 locale: ${locale}`);
      }
      storage.set(LOCALE_STORAGE_KEY, locale);
    },
  };
}
