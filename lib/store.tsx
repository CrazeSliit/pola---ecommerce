"use client";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { Lang } from "./i18n";
import { productById } from "./data";

export type CartItem = { id: string; qty: number; color?: string; size?: string; selected: boolean };
type Toast = { id: number; text: string; tone?: "ok" | "info" | "err" };

type Store = {
  theme: "light" | "dark";
  toggleTheme: () => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  cart: CartItem[];
  addToCart: (id: string, opts?: { qty?: number; color?: string; size?: string; from?: HTMLElement | null; silent?: boolean }) => void;
  setQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  toggleSelect: (id: string) => void;
  selectAll: (v: boolean) => void;
  cartCount: number;
  subtotal: number;
  wish: string[];
  toggleWish: (id: string) => boolean;
  toasts: Toast[];
  toast: (text: string, tone?: Toast["tone"]) => void;
  miniOpen: boolean;
  setMiniOpen: (v: boolean) => void;
  bump: number;
  consent: "yes" | "no" | null;
  setConsent: (v: "yes" | "no") => void;
  collected: string[];
  collect: (id: string) => void;
};

const Ctx = createContext<Store | null>(null);
export const useStore = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useStore outside provider");
  return c;
};

const read = <T,>(k: string, d: T): T => {
  try {
    const v = localStorage.getItem(k);
    return v ? (JSON.parse(v) as T) : d;
  } catch {
    return d;
  }
};
const write = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
};

export const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function flyToCart(from: HTMLElement) {
  if (prefersReduced()) return;
  const target = Array.from(document.querySelectorAll<HTMLElement>("[data-cart-target]")).find((el) => el.offsetParent !== null);
  if (!target) return;
  const img = from.tagName === "IMG" ? (from as HTMLImageElement) : from.querySelector("img");
  const a = from.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const ghost = document.createElement("div");
  ghost.className = "fly-ghost";
  if (img?.src) ghost.style.backgroundImage = `url(${img.src})`;
  const size = Math.min(a.width, 120);
  Object.assign(ghost.style, { left: `${a.left + a.width / 2 - size / 2}px`, top: `${a.top + a.height / 2 - size / 2}px`, width: `${size}px`, height: `${size}px` });
  document.body.appendChild(ghost);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const anim = ghost.animate(
    [
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 140}px) scale(0.6)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.12)`, opacity: 0.4 },
    ],
    { duration: 700, easing: "cubic-bezier(0.22,1,0.36,1)" }
  );
  anim.onfinish = () => ghost.remove();
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [lang, setLangS] = useState<Lang>("en");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wish, setWish] = useState<string[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [miniOpen, setMiniOpen] = useState(false);
  const [bump, setBump] = useState(0);
  const [consent, setConsentS] = useState<"yes" | "no" | null>(null);
  const [collected, setCollected] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const ready = useRef(false);
  const tid = useRef(1);

  useEffect(() => {
    const th = read<"light" | "dark" | null>("pola-theme", null);
    setTheme(th ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
    setLangS(read<Lang>("pola-lang", "en"));
    setCart(
      read<CartItem[]>("pola-cart", [
        { id: "p03", qty: 1, selected: true },
        { id: "p16", qty: 2, selected: true },
        { id: "p13", qty: 1, size: "42", selected: true },
      ])
    );
    setWish(read<string[]>("pola-wish", []));
    setConsentS(read<"yes" | "no" | null>("pola-consent", null));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    ready.current = true;
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = lang === "si" ? "si" : lang === "ta" ? "ta" : "en";
    if (!ready.current || consent === "no") return;
    write("pola-theme", theme);
    write("pola-lang", lang);
    write("pola-cart", cart);
    write("pola-wish", wish);
  }, [theme, lang, cart, wish, consent, hydrated]);

  const toast = useCallback((text: string, tone: Toast["tone"] = "ok") => {
    const id = tid.current++;
    setToasts((t) => [...t, { id, text, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  const toggleTheme = useCallback(() => {
    document.documentElement.classList.add("theme-anim");
    setTheme((t) => (t === "light" ? "dark" : "light"));
    setTimeout(() => document.documentElement.classList.remove("theme-anim"), 450);
  }, []);

  const addToCart: Store["addToCart"] = useCallback(
    (id, opts = {}) => {
      if (opts.from) flyToCart(opts.from);
      setCart((c) => {
        const ex = c.find((i) => i.id === id);
        if (ex) return c.map((i) => (i.id === id ? { ...i, qty: i.qty + (opts.qty || 1) } : i));
        return [...c, { id, qty: opts.qty || 1, color: opts.color, size: opts.size, selected: true }];
      });
      setTimeout(() => {
        setBump((b) => b + 1);
        if (!opts.silent) setMiniOpen(true);
      }, prefersReduced() ? 0 : 620);
    },
    []
  );

  const value = useMemo<Store>(() => {
    const cartCount = cart.reduce((s, i) => s + i.qty, 0);
    const subtotal = cart.filter((i) => i.selected).reduce((s, i) => s + productById(i.id).price * i.qty, 0);
    return {
      theme, toggleTheme, lang,
      setLang: (l) => setLangS(l),
      cart, addToCart,
      setQty: (id, qty) => setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: Math.max(1, Math.min(99, qty)) } : i))),
      removeItem: (id) => setCart((c) => c.filter((i) => i.id !== id)),
      toggleSelect: (id) => setCart((c) => c.map((i) => (i.id === id ? { ...i, selected: !i.selected } : i))),
      selectAll: (v) => setCart((c) => c.map((i) => ({ ...i, selected: v }))),
      cartCount, subtotal, wish,
      toggleWish: (id) => {
        const has = wish.includes(id);
        setWish((w) => (has ? w.filter((x) => x !== id) : [...w, id]));
        toast(has ? "Removed from wishlist" : "Saved to wishlist", "info");
        return !has;
      },
      toasts, toast, miniOpen, setMiniOpen, bump, consent,
      setConsent: (v) => {
        setConsentS(v);
        if (v === "yes") write("pola-consent", "yes");
        else {
          try {
            ["pola-theme", "pola-lang", "pola-cart", "pola-wish"].forEach((k) => localStorage.removeItem(k));
            localStorage.setItem("pola-consent", JSON.stringify("no"));
          } catch {}
        }
      },
      collected,
      collect: (id) => {
        setCollected((c) => (c.includes(id) ? c : [...c, id]));
        toast("Voucher collected. It applies at checkout.");
      },
    };
  }, [theme, toggleTheme, lang, cart, addToCart, wish, toasts, toast, miniOpen, bump, consent, collected]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
