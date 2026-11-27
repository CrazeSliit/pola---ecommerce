"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { categories, products, formatLKR } from "@/lib/data";
import { useStore } from "@/lib/store";
import { t } from "@/lib/i18n";
import { Icon, Tuk } from "./Icons";
import { Img } from "./ui";

const trending = ["iPhone 13", "Air fryer", "Saree", "School bags", "Earbuds", "Ceylon tea", "Sofa"];

export function SearchBar({ variant = "header" }: { variant?: "header" | "hero" }) {
  const { lang, toast } = useStore();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [focus, setFocus] = useState(false);
  const [loading, setLoading] = useState(false);
  const [act, setAct] = useState(-1);
  const [recent, setRecent] = useState<string[]>(["Galaxy A55", "Rice 5kg", "Backpack"]);
  const wrap = useRef<HTMLDivElement>(null);
  const id = variant === "hero" ? "hero-search" : "hdr-search";

  const matches = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return products.slice(0, 4);
    return products.filter((p) => (p.title + p.brand + p.cat).toLowerCase().includes(s) && (cat === "all" || p.cat === cat)).slice(0, 5);
  }, [q, cat]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) setFocus(false); };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const submit = (term = q) => {
    const s = term.trim();
    setFocus(false);
    setLoading(true);
    if (s) setRecent((r) => [s, ...r.filter((x) => x !== s)].slice(0, 4));
    setTimeout(() => {
      setLoading(false);
      router.push(`/search?q=${encodeURIComponent(s)}${cat !== "all" ? `&cat=${cat}` : ""}`);
    }, 650);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setAct((a) => Math.min(matches.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setAct((a) => Math.max(-1, a - 1)); }
    else if (e.key === "Escape") setFocus(false);
    else if (e.key === "Enter" && act >= 0) { e.preventDefault(); setFocus(false); router.push(`/product/${matches[act].id}`); }
  };

  return (
    <div className={`search ${focus ? "focus" : ""} ${variant === "hero" ? "hero-search" : ""}`} ref={wrap}>
      <form className="search-bar" role="search" onSubmit={(e) => { e.preventDefault(); submit(); }}>
        <label htmlFor={`${id}-cat`} className="sr-only">Category</label>
        <select id={`${id}-cat`} value={cat} onChange={(e) => setCat(e.target.value)} className="d-only">
          <option value="all">{t("all", lang)}</option>
          {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
        <label htmlFor={id} className="sr-only">Search Pola</label>
        <input
          id={id} type="search" autoComplete="off" placeholder={t("search", lang)} value={q}
          onChange={(e) => { setQ(e.target.value); setAct(-1); }} onFocus={() => setFocus(true)} onKeyDown={onKey}
          role="combobox" aria-expanded={focus} aria-controls={`${id}-list`} aria-autocomplete="list"
        />
        <button type="button" className="cam" aria-label="Search by image" onClick={() => toast("Image search: drop a photo to find similar products", "info")}>
          <Icon name="camera" />
        </button>
        <button type="submit" className="go" aria-label={t("searchBtn", lang)}>
          {loading ? <Tuk className="tuk-load" /> : <Icon name="search" size={20} />}
          <span className="d-only">{t("searchBtn", lang)}</span>
        </button>
      </form>
      {focus && (
        <div className="suggest" id={`${id}-list`}>
          <div>
            <h4>Recent</h4>
            {recent.map((r, i) => (
              <button key={r} type="button" className="s-item" style={{ ["--i" as any]: i, border: 0, background: "transparent", width: "100%", textAlign: "left" }} onClick={() => { setQ(r); submit(r); }}>
                <Icon name="clock" size={18} /> {r}
              </button>
            ))}
            <h4 style={{ marginTop: 16 }}>Trending</h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {trending.map((r) => (
                <button key={r} type="button" className="chip" style={{ minHeight: 40 }} onClick={() => { setQ(r); submit(r); }}>
                  <Icon name="bolt" size={14} /> {r}
                </button>
              ))}
            </div>
          </div>
          <div role="listbox" aria-label="Products">
            <h4>{q ? `Products for “${q}”` : "Popular right now"}</h4>
            {matches.length === 0 && <p className="muted" style={{ padding: 10 }}>No direct matches. Press Search to see related items.</p>}
            {matches.map((p, i) => (
              <a key={p.id} href={`/product/${p.id}`} role="option" aria-selected={act === i} className={`s-item ${act === i ? "act" : ""}`} style={{ ["--i" as any]: i + 2 }}
                 onClick={(e) => { e.preventDefault(); setFocus(false); router.push(`/product/${p.id}`); }}>
                <span style={{ position: "relative", width: 44, height: 44, borderRadius: 10, overflow: "hidden", flexShrink: 0, background: "var(--ice)" }}>
                  <Img id={p.img} w={100} alt="" />
                </span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontWeight: 500 }}>{p.title}</span>
                  <span className="price" style={{ fontSize: 14 }}>{formatLKR(p.price)}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
      <style>{`.tuk-load{width:34px;height:26px;animation:spinTuk .6s ease-in-out infinite alternate}`}</style>
    </div>
  );
}
