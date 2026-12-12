# Lab Management System — Mini Program Frontend

English | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [日本語](README.ja.md)

Lab Management System mini program frontend (`lab-management-system-miniprogram`) — one-line system positioning (TBD).

This repository is the runnable companion project for the "(book info TBD)" case study (TBD), serving as the **source of truth** for the book's code blocks.

## Quick Start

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

## Features

Describe the core features point by point (see `docs/functions/function-tree.md`).

## Tech Stack

| Technology | Version |
| :--- | :--- |
| Taro / React | 4.3.0 pinned / 18.3.1 (all @tarojs/* locked to the same version) |
| Toolchain | typescript ^5.7 / vitest ^4 / eslint ^9 / prettier ^3 / webpack 5.91.0 |

> Dependency versions match the `version_lock` in `version-lock.json`; do not introduce libraries outside the lock.

## Companion Books and Chapter Mapping

| Chapter | Topic | Source Files |
| :--- | :--- | :--- |
| (TBD) | | |

## Quick Links

- [CLAUDE.md](CLAUDE.md) — Development conventions and coding standards
- [系统架构.md](docs/ARCHITECTURE.md) — Structure / boundaries / data flow / decisions
- [功能规格.md](docs/functions/function-tree.md) — Feature names, descriptions, and acceptance criteria
- [Future Development Plan](PLAN.md) — Todos and iteration direction
- [Changelog](CHANGELOG.md) — Version change history
