/**
 * Taro storage 语言存储适配器（统一封装 Taro.setStorage*，禁止散落组件）。
 * getStorageSync 对缺 key 返空串（非 undefined），桥接回 undefined 语义。
 */
import Taro from "@tarojs/taro";
import { createLocaleStore, type LocaleStorage, type LocaleStore } from "./locale-store";

export function createTaroLocaleStorage(): LocaleStorage {
  return {
    get(key: string): string | undefined {
      const value = Taro.getStorageSync(key);
      return typeof value === "string" && value ? value : undefined;
    },
    set(key: string, value: string): void {
      Taro.setStorageSync(key, value);
    },
    remove(key: string): void {
      Taro.removeStorageSync(key);
    },
  };
}

export function createTaroLocaleStore(): LocaleStore {
  return createLocaleStore(createTaroLocaleStorage());
}
