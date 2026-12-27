import { View, Text } from "@tarojs/components";
import { LanguagePicker } from "../../i18n/language-picker";
import { useI18n } from "../../i18n/use-i18n";
import "./index.scss";

// 骨架期单页占位：无业务、无数据获取（API 面等 shared 契约生成物，suite-hard-rules §4）。
export default function Index() {
  const { locale, setLocale, t } = useI18n();
  return (
    <View className="index">
      <Text>lab-management-system-miniprogram</Text>
      <LanguagePicker locale={locale} setLocale={setLocale} t={t} />
    </View>
  );
}
