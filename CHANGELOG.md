# 更新日志

格式照 `v<MAJOR>.<MINOR>.<PATCH>-<YYYYMMDD>`（tag 即放行：全量回归绿后打 tag）。

尚无 tag。

## [Unreleased]

- feat(i18n): 六语内核 + 骨架首页语言选择器（2026-12-26 多语言镜像波）——简体中文/繁體中文/English/日本語/Deutsch/Español 六语；本仓仍为 Phase 0 骨架（无登录页），语言选择器先挂唯一 index 页并保留原产品名文案，单行紧凑 + 省略号防变形；选择持久化到 Taro storage `lab.locale` 并即时刷新，非法持久化值自愈回默认；登录页相关键已入字典，登录页落地时复用同一内核与选择器。零依赖内核 `src/i18n/`（messages / locale-store / taro-locale-store / use-i18n / language-picker），仅翻译 UI chrome；新增 14 个 vitest 用例（内核 9 + 首页 5，工程设施测试不挂功能 ID）。门 L0-L5 全绿（含 L4.5 weapp 构建）。兄弟仓 saas-identity-platform-miniprogram 同批。
