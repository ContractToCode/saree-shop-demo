import { createContext, useContext, useState, type ReactNode } from "react";
import { products, type Product } from "./catalog";
export type Line = { id: string; qty: number; stitched: boolean };
type Order = {
  number: string;
  total: number;
  items: Line[];
  date: string;
  delivery: string;
  payment: string;
};
type Data = {
  bag: Line[];
  saved: string[];
  profile: Record<string, string>;
  orders: Order[];
  newsletter: string;
};
const key = "ordhani.v1";
const service = {
  load(): Data {
    try {
      const data = JSON.parse(localStorage.getItem(key) || "null");
      if (data) return data;
    } catch {}
    return { bag: [], saved: [], profile: {}, orders: [], newsletter: "" };
  },
  save(data: Data) {
    localStorage.setItem(key, JSON.stringify(data));
  },
};
type Panel = "menu" | "search" | "bag" | "collections" | Product | null;
function useShopping() {
  const [data, set] = useState(service.load),
    [panel, open] = useState<Panel>(null);
  function update(patch: Partial<Data>) {
    const next = { ...data, ...patch };
    service.save(next);
    set(next);
  }
  const { bag, saved } = data;
  const remaining = (p: Product) =>
    p.stock - bag.filter((l) => l.id === p.id).reduce((n, l) => n + l.qty, 0);
  function change(i: number, qty: number) {
    update({
      bag: bag
        .map((l, j) => (i === j ? { ...l, qty } : l))
        .filter((l) => l.qty > 0),
    });
  }
  function add(p: Product, qty = 1, stitched = false, show = true) {
    const i = bag.findIndex((l) => l.id === p.id && l.stitched === stitched);
    if (remaining(p) >= qty) {
      if (i < 0) update({ bag: [...bag, { id: p.id, qty, stitched }] });
      else change(i, bag[i].qty + qty);
    }
    open(show ? "bag" : null);
  }
  function toggle(id: string) {
    update({
      saved: saved.includes(id)
        ? saved.filter((s) => s !== id)
        : [...saved, id],
    });
  }
  const items = bag.map((l) => ({
    ...l,
    p: products.find((p) => p.id === l.id)!,
  }));
  return {
    ...data,
    items,
    update,
    panel,
    open,
    change,
    add,
    toggle,
    remaining,
    count: bag.reduce((v, l) => v + l.qty, 0),
    subtotal: items.reduce(
      (v, l) => v + l.qty * (l.p.price + (l.stitched ? 1500 : 0)),
      0,
    ),
  };
}
const Shop = createContext<ReturnType<typeof useShopping>>(null!);
export const useShop = () => useContext(Shop);
export function Provider({ children }: { children: ReactNode }) {
  return <Shop.Provider value={useShopping()}>{children}</Shop.Provider>;
}
