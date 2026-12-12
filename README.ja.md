# Lab 管理システム ミニプログラム版

[English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | 日本語

Lab 管理システム ミニプログラム版（`lab-management-system-miniprogram`）——システムの位置づけを一言で（未定）。

本リポジトリは『（書籍情報未定）』のケース（未定）の実行可能な付属プロジェクトであり、書籍コードブロックの **source of truth** です。

## クイックスタート

```bash
# 前置：node + npm（依赖一律走 npmmirror）
npm install --registry=https://registry.npmmirror.com --legacy-peer-deps           # 安装依赖（Taro 4.3 钉版）
npx --no prettier --check src tests config        # L1 格式
npx --no eslint src tests config                  # L2 静态
npx --no tsc --noEmit                             # L3 类型
npx --no vitest run                               # L4 测试
npx --no taro build --type weapp                  # L4.5 weapp 构建门
npm run dev:weapp                                 # 本地开发（watch 构建微信小程序）
```

## 機能特性

コア機能を項目ごとに記述します（`docs/functions/function-tree.md` を参照）。

## 技術スタック

| 技術 | バージョン |
| :--- | :--- |
| Taro / React | 4.3.0 バージョン固定 / 18.3.1（@tarojs/* は同一バージョンに統一） |
| ツールチェーン | typescript ^5.7 / vitest ^4 / eslint ^9 / prettier ^3 / webpack 5.91.0 |

> 依存パッケージのバージョンは `version-lock.json` の `version_lock` と一致させており、lock 外のライブラリは導入しません。

## 関連書籍と章マッピング

| 章 | テーマ | 対応ソースファイル |
| :--- | :--- | :--- |
| （未定） | | |

## クイックリンク

- [CLAUDE.md](CLAUDE.md) — 開発規約とコーディング規範
- [系统架构.md](docs/ARCHITECTURE.md) — 構造 / 境界 / データフロー / 意思決定
- [功能规格.md](docs/functions/function-tree.md) — 機能名・説明・受け入れ基準
- [今後の開発計画](PLAN.md) — TODO と改善の方向性
- [更新履歴](CHANGELOG.md) — バージョン変更履歴
