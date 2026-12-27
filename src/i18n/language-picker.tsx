/**
 * 语言选择器（2026-12-26 六语登录镜像波；RN/Flutter LanguageSwitcher 同构）。
 * 当前骨架期挂唯一首页底部紧凑单行，点击拉起小程序原生 selector 六语原生名；
 * 文案单行省略防长语言名撑破布局。状态由宿主页面传入，保证同页文案同步切换。
 */
import { Picker, Text, View } from "@tarojs/components";
import { LANGUAGE_NAMES, LOCALES, type Locale } from "./messages";
import "./language-picker.scss";

interface LanguagePickerProps {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}

export function LanguagePicker({ locale, setLocale, t }: LanguagePickerProps) {
  const index = LOCALES.indexOf(locale);

  return (
    <Picker
      className="language-picker"
      mode="selector"
      range={LOCALES.map((code) => LANGUAGE_NAMES[code])}
      value={index}
      onChange={(e) => {
        const selected = LOCALES[Number(e.detail.value)];
        if (selected) {
          setLocale(selected);
        }
      }}
    >
      <View className="language-picker-row">
        <Text className="language-picker-label">
          {t("language.current", { label: LANGUAGE_NAMES[locale] })}
        </Text>
      </View>
    </Picker>
  );
}
