"use client";

import { useSyncExternalStore } from "react";

// My List stays on the visitor's own device. Nothing is uploaded until they press send on WhatsApp.
export interface MyListState {
  items: { id: string; qty: number }[];
  note: string;
  /** "Needed by" date as yyyy-mm-dd, or empty. */
  date: string;
}

const KEY = "shoki-list";
const EMPTY: MyListState = { items: [], note: "", date: "" };
export const MAX_QTY = 99;

let cache: MyListState | null = null;
const listeners = new Set<() => void>();

function parse(raw: string | null): MyListState {
  try {
    const data = JSON.parse(raw ?? "null");
    if (!data || !Array.isArray(data.items)) return EMPTY;
    return {
      items: data.items.filter(
        (i: unknown): i is MyListState["items"][number] =>
          typeof (i as { id?: unknown })?.id === "string" && Number.isInteger((i as { qty?: unknown }).qty),
      ),
      note: typeof data.note === "string" ? data.note : "",
      date: typeof data.date === "string" ? data.date : "",
    };
  } catch {
    return EMPTY;
  }
}

function read(): MyListState {
  if (cache) return cache;
  try {
    cache = parse(window.localStorage.getItem(KEY));
  } catch {
    cache = EMPTY; // Storage blocked: the list lasts until the page is closed.
  }
  return cache;
}

function write(next: MyListState) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  // Keeps two open tabs in step.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cache = null;
    onChange();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export const useMyList = () => useSyncExternalStore(subscribe, read, () => EMPTY);

export const myList = {
  toggle(id: string) {
    const list = read();
    const has = list.items.some((i) => i.id === id);
    write({ ...list, items: has ? list.items.filter((i) => i.id !== id) : [...list.items, { id, qty: 1 }] });
  },
  setQty(id: string, qty: number) {
    const list = read();
    const safe = Math.min(MAX_QTY, Math.max(1, qty));
    write({ ...list, items: list.items.map((i) => (i.id === id ? { ...i, qty: safe } : i)) });
  },
  remove(id: string) {
    const list = read();
    write({ ...list, items: list.items.filter((i) => i.id !== id) });
  },
  setDetails(details: Partial<Pick<MyListState, "note" | "date">>) {
    write({ ...read(), ...details });
  },
  clear() {
    write(EMPTY);
  },
};
