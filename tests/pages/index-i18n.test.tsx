// @vitest-environment jsdom
/**
 * 骨架首页六语测试（2026-12-26 六语登录镜像波）：
 * lab-miniprogram 仍为 Phase 0 骨架（无登录页），语言选择器先挂唯一页面并持久化
 * 到 lab.locale；将来登录页落地时直接复用同一 store/组件。
 * 工程设施测试不挂业务功能 ID（fn.ts 纪律）。
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, createElement } from "react";
import type { ReactElement, ReactNode } from "react";
import { createRoot } from "react-dom/client";
import type { Root } from "react-dom/client";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

type Captured = { type: string; props: Record<string, unknown> };

const captured = vi.hoisted(() => ({ items: [] as Captured[] }));

const taroMock = vi.hoisted(() => {
  const storage = new Map<string, string>();
  return {
    storage,
    taro: {
      getStorageSync: (key: string) => storage.get(key) ?? "",
      setStorageSync: (key: string, value: string) => {
        storage.set(key, value);
      },
      removeStorageSync: (key: string) => {
        storage.delete(key);
      },
    },
  };
});

vi.mock("@tarojs/taro", () => ({ default: taroMock.taro }));

vi.mock("@tarojs/components", async () => {
  const React = await import("react");
  const make =
    (type: string) =>
    (props: Record<string, unknown>): ReactElement => {
      captured.items.push({ type, props });
      return React.createElement(React.Fragment, null, props.children as ReactNode);
    };
  return {
    View: make("View"),
    Text: make("Text"),
    Picker: make("Picker"),
  };
});

import { LANGUAGE_NAMES, LOCALES, translate } from "../../src/i18n/messages";
import { LOCALE_STORAGE_KEY } from "../../src/i18n/locale-store";
import Index from "../../src/pages/index";

let root: Root | undefined;
let container: HTMLDivElement | undefined;

function renderIndex(): void {
  captured.items.length = 0;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root!.render(createElement(Index));
  });
}

function entries(type: string): Captured[] {
  return captured.items.filter((item) => item.type === type);
}

function lastOf(type: string): Captured {
  const list = entries(type);
  const last = list[list.length - 1];
  if (!last) {
    throw new Error(`未渲染 ${type}`);
  }
  return last;
}

function changeLocale(index: number): void {
  const picker = lastOf("Picker");
  captured.items.length = 0;
  act(() => {
    const onChange = picker.props.onChange as (e: { detail: { value: number } }) => void;
    onChange({ detail: { value: index } });
  });
}

beforeEach(() => {
  taroMock.storage.clear();
});

afterEach(() => {
  if (root) {
    act(() => {
      root!.unmount();
    });
  }
  container?.remove();
  root = undefined;
  container = undefined;
});

describe("Index 六语选择（默认 zh-CN + 持久化）", () => {
  it("默认 zh-CN：既有产品名保留，语言选择器六语选项齐全", () => {
    renderIndex();
    const text = container!.textContent ?? "";
    expect(text).toContain("lab-management-system-miniprogram");
    expect(text).toContain("界面语言：简体中文");
    const picker = lastOf("Picker");
    expect(picker.props.range).toEqual(LOCALES.map((code) => LANGUAGE_NAMES[code]));
    expect(picker.props.value).toBe(0);
    expect(entries("View")[0]!.props.className).toBe("index");
  });

  it("切换到 English：选择器文案即时更新并写 lab.locale storage", () => {
    renderIndex();
    changeLocale(2);
    const text = container!.textContent ?? "";
    expect(text).toContain("lab-management-system-miniprogram");
    expect(text).toContain("Language: English");
    expect(lastOf("Picker").props.value).toBe(2);
    expect(taroMock.storage.get(LOCALE_STORAGE_KEY)).toBe("en");
  });

  it("预置 de：进入页面即按德语渲染（持久化回读）", () => {
    taroMock.storage.set(LOCALE_STORAGE_KEY, "de");
    renderIndex();
    expect(container!.textContent).toContain("Sprache: Deutsch");
    expect(lastOf("Picker").props.value).toBe(4);
  });

  it("六语逐一切换：选择器文案与字典一致且写入 storage", () => {
    renderIndex();
    changeLocale(2); // 先离开默认 zh-CN，保证随后遍历含 0 在内每次都触发真切换
    for (const [index, code] of LOCALES.entries()) {
      changeLocale(index);
      expect(container!.textContent).toContain(
        translate(code, "language.current", { label: LANGUAGE_NAMES[code] }),
      );
      expect(lastOf("Picker").props.value).toBe(index);
      expect(taroMock.storage.get(LOCALE_STORAGE_KEY)).toBe(code);
    }
  });

  it("非法持久化值自愈：回 zh-CN 并清掉坏值", () => {
    taroMock.storage.set(LOCALE_STORAGE_KEY, "fr");
    renderIndex();
    expect(container!.textContent).toContain("界面语言：简体中文");
    expect(taroMock.storage.has(LOCALE_STORAGE_KEY)).toBe(false);
  });
});
