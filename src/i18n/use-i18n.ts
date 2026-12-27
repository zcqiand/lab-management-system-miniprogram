import { useCallback, useState } from "react";
import { translate, type Locale } from "./messages";
import type { LocaleStore } from "./locale-store";
import { createTaroLocaleStore } from "./taro-locale-store";

export interface UseI18nResult {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}

/**
 * 页面级 i18n hook：挂载时从持久化读一次语言；切换即更新当前页并写存储，
 * 其他页面进来时各自 hydrate（小程序页面是独立渲染根，无需全局 Provider）。
 */
export function useI18n(store?: LocaleStore): UseI18nResult {
  const [localeStore] = useState(() => store ?? createTaroLocaleStore());
  const [locale, setLocaleState] = useState<Locale>(() => localeStore.hydrate());

  const setLocale = useCallback(
    (next: Locale): void => {
      localeStore.select(next);
      setLocaleState(next);
    },
    [localeStore],
  );

  const t = useCallback(
    (key: string, params?: Record<string, string | number>): string =>
      translate(locale, key, params),
    [locale],
  );

  return { locale, setLocale, t };
}
