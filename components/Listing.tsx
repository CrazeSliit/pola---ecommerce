"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { categories, products, formatLKR, type Product } from "@/lib/data";
import { Icon, Stars } from "./Icons";
import { EmptyState, ProductCard, SectionHead } from "./ui";

type F = { min: number; max: number; brands: string[]; rating: number; free: boolean; cod: boolean; mall: boolean };
const MAXP = 250000;
const init: F = { min: 0, max: MAXP, brands: [], rating: 0, free: false, cod: false, mall: false };

function PriceRange({ f, set }: { f: F; set: (p: Partial<F>) => void }) {
  const [bounce, setBounce] = useState(false);
  const rel = () => { setBounce(true); setTimeout(() => setBounce(false), 420); };
  return (
    <div>
      <div className={`range ${bounce ? "bounce" : ""}`}>
        <div className="tr"><i style={{ left: `${(f.min / MAXP) * 100}%`, right: `${100 - (f.max / MAXP) * 100}%` }} /></div>
        <input type="range" min={0} max={MAXP} step={1000} value={f.min} aria-label="Minimum price" onChange={(e) => set({ min: Math.min(+e.target.value, f.max - 1000) })} onPointerUp={rel} onKeyUp={rel} />
        <input type="range" min={0} max={MAXP} step={1000} value={f.max} aria-label="Maximum price" onChange={(e) => set({ max: Math.max(+e.target.value, f.min + 1000) })} onPointerUp={rel} onKeyUp={rel} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 600 }} className="num"><span>{formatLKR(f.min)}</span><span>{formatLKR(f.max)}{f.max === MAXP ? "+" : ""}</span></div>
    </div>
  );
}

function FilterPanel({ f, set, brands, slug }: { f: F; set: (p: Partial<F>) => void; brands: string[]; slug?: string }) {
  return (
    <>
      <div className="fgroup">
        <h4>Category</h4>
        <nav className="tree" aria-label="Categories">
          {categories.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} aria-current={slug === c.slug ? "page" : undefined}>
              <span>{c.name}</span><span className="muted num" style={{ fontSize: 13 }}>{products.filter((p) => p.cat === c.slug).length}</span>
            </Link>
          ))}
        </nav>
      </div>
      <div className="fgroup"><h4>Price range</h4><PriceRange f={f} set={set} /></div>
      {brands.length > 0 && (
        <div className="fgroup">
          <h4>Brand</h4>
          {brands.map((b) => (
            <label key={b} className="check" style={{ display: "flex" }}>
              <input type="checkbox" checked={f.brands.includes(b)} onChange={(e) => set({ brands: e.target.checked ? [...f.brands, b] : f.brands.filter((x) => x !== b) })} /> {b}
            </label>
          ))}
        </div>
      )}
      <div className="fgroup">
        <h4>Rating</h4>
        {[4.5, 4, 0].map((r) => (
          <label key={r} className="check" style={{ display: "flex" }}>
            <input type="radio" name="rating" checked={f.rating === r} onChange={() => set({ rating: r })} />
            {r ? <><Stars value={r} /> {r}+ </> : "Any rating"}
          </label>
        ))}
      </div>
      <div className="fgroup">
        <h4>Delivery & payment</h4>
        <label className="check" style={{ display: "flex" }}><input type="checkbox" checked={f.free} onChange={(e) => set({ free: e.target.checked })} /> Free delivery</label>
        <label className="check" style={{ display: "flex" }}><input type="checkbox" checked={f.cod} onChange={(e) => set({ cod: e.target.checked })} /> Cash on delivery</label>
        <label className="check" style={{ display: "flex" }}><input type="checkbox" checked={f.mall} onChange={(e) => set({ mall: e.target.checked })} /> Pola Mall only</label>
      </div>
    </>
  );
}

function Sheet({ onClose, children, title }: { onClose: () => void; children: React.ReactNode; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const y0 = useRef<number | null>(null);
  const onDown = (e: React.PointerEvent) => { y0.current = e.clientY; };
  const onMove = (e: React.PointerEvent) => { if (y0.current == null || !ref.current) return; const dy = Math.max(0, e.clientY - y0.current); ref.current.style.transform = `translateY(${dy}px)`; };
  const onUp = (e: React.PointerEvent) => {
    if (y0.current == null || !ref.current) return;
    const dy = e.clientY - y0.current; y0.current = null;
    if (dy > 100) onClose(); else { ref.current.style.transition = "transform 250ms var(--ease)"; ref.current.style.transform = ""; setTimeout(() => ref.current && (ref.current.style.transition = ""), 260); }
  };
  return (
    <>
      <div className="scrim" onClick={onClose} />
      <div className="sheet" ref={ref} role="dialog" aria-modal="true" aria-label={title}>
        <div onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} style={{ touchAction: "none", cursor: "grab" }}>
          <div className="grab" />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 20px 8px" }}>
            <h2 style={{ fontSize: 22 }}>{title}</h2>
            <button className="icon-btn" aria-label="Close" onClick={onClose}><Icon name="x" /></button>
          </div>
        </div>
        <div style={{ overflow: "auto", padding: "0 20px 20px", touchAction: "pan-y" }}>{children}</div>
      </div>
    </>
  );
}

export function Listing({ slug, q }: { slug?: string; q?: string }) {
  const cat = categories.find((c) => c.slug === slug);
  const base = useMemo<Product[]>(() => {
    if (cat) return products.filter((p) => p.cat === cat.slug);
    const s = (q || "").toLowerCase().trim();
    if (!s || s === "deals") return products.filter((p) => p.old);
    const words = s.split(/\s+/);
    const hit = products.filter((p) => words.some((w) => (p.title + " " + p.brand + " " + p.cat).toLowerCase().includes(w.replace(/s$/, ""))));
    return hit;
  }, [cat, q]);
  const brands = useMemo(() => Array.from(new Set(base.map((p) => p.brand))).sort(), [base]);
  const [f, setF] = useState<F>(init);
  const [sort, setSort] = useState("pop");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [sheet, setSheet] = useState(false);
  const [phase, setPhase] = useState<"in" | "out">("in");
  const [shown, setShown] = useState<Product[]>([]);
  const [chipKey, setChipKey] = useState(0);
  const set = (p: Partial<F>) => { setF((x) => ({ ...x, ...p })); setPage(1); setChipKey((k) => k + 1); };

  const results = useMemo(() => {
    let r = base.filter((p) => p.price >= f.min && (f.max >= MAXP || p.price <= f.max) && (!f.brands.length || f.brands.includes(p.brand)) && p.rating >= f.rating && (!f.free || p.free) && (!f.cod || p.cod) && (!f.mall || p.mall));
    if (sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    if (sort === "rating") r = [...r].sort((a, b) => b.rating - a.rating);
    if (sort === "new") r = [...r].reverse();
    if (sort === "pop") r = [...r].sort((a, b) => b.sold - a.sold);
    return r;
  }, [base, f, sort]);

  const per = 12;
  const pages = Math.max(1, Math.ceil(results.length / per));
  const slice = results.slice((page - 1) * per, page * per);
  const sig = slice.map((p) => p.id).join() + view;

  useEffect(() => {
    if (!shown.length) { setShown(slice); return; }
    setPhase("out");
    const id = setTimeout(() => { setShown(slice); setPhase("in"); }, 180);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sig]);

  const chips: [string, () => void][] = [];
  if (f.min > 0 || f.max < MAXP) chips.push([`${formatLKR(f.min)} – ${formatLKR(f.max)}`, () => set({ min: 0, max: MAXP })]);
  f.brands.forEach((b) => chips.push([b, () => set({ brands: f.brands.filter((x) => x !== b) })]));
  if (f.rating) chips.push([`${f.rating}★ & up`, () => set({ rating: 0 })]);
  if (f.free) chips.push(["Free delivery", () => set({ free: false })]);
  if (f.cod) chips.push(["COD", () => set({ cod: false })]);
  if (f.mall) chips.push(["Pola Mall", () => set({ mall: false })]);

  const title = cat ? cat.name : q && q !== "deals" ? `“${q}”` : "Today’s deals";
  const l2 = cat ? "Delivered islandwide." : q && q !== "deals" ? `${results.length} matches.` : "Prices that drop daily.";

  return (
    <div className="container">
      <div className="page-banner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link><Icon name="chevR" size={14} />
          {cat ? <><span>Categories</span><Icon name="chevR" size={14} /><span aria-current="page" style={{ color: "var(--text)", fontWeight: 600 }}>{cat.name}</span></> : <span aria-current="page" style={{ color: "var(--text)", fontWeight: 600 }}>Search</span>}
        </nav>
        <SectionHead over={cat ? "CATEGORY" : "SEARCH RESULTS"} l1={`${title}.`.replace("..", ".").replace("”.", "”.")} l2={l2} size="md" />
      </div>

      <div className="m-only m-filterbar">
        <button className="btn btn-outline sm" style={{ flex: 1 }} onClick={() => setSheet(true)}><Icon name="filter" size={18} /> Filter{chips.length ? ` (${chips.length})` : ""}</button>
        <label className="sr-only" htmlFor="m-sort">Sort</label>
        <select id="m-sort" className="select" style={{ flex: 1, minHeight: 44, borderRadius: 999 }} value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="pop">Sort: Popular</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option><option value="new">Newest</option>
        </select>
      </div>

      <div className="listing">
        <aside className="filters d-only" aria-label="Filters"><FilterPanel f={f} set={set} brands={brands} slug={slug} /></aside>
        <div>
          <div className="sortbar">
            <p aria-live="polite"><b className="num">{results.length}</b> <span className="muted">results</span></p>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }} className="d-only">
              <label htmlFor="sort" className="muted" style={{ fontSize: 14, fontWeight: 600 }}>Sort by</label>
              <select id="sort" className="select" style={{ width: 200, minHeight: 44 }} value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="pop">Popular</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option><option value="new">Newest</option>
              </select>
              <div className="seg" role="group" aria-label="View">
                <button aria-pressed={view === "grid"} aria-label="Grid view" onClick={() => setView("grid")}><Icon name="grid" size={18} /></button>
                <button aria-pressed={view === "list"} aria-label="List view" onClick={() => setView("list")}><Icon name="list" size={18} /></button>
              </div>
            </div>
          </div>
          {chips.length > 0 && (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
              {chips.map(([l, rm], i) => (
                <span key={l + chipKey} className="chip on pop" style={{ animationDelay: `${i * 40}ms` }}>{l}<button className="x" aria-label={`Remove ${l}`} onClick={rm}><Icon name="x" size={14} /></button></span>
              ))}
              <button className="btn btn-ghost sm" onClick={() => set(init)}>Clear all</button>
            </div>
          )}
          {results.length === 0 ? (
            <EmptyState kind="search" title="Nothing matches yet." line="Try fewer filters or a different word. We search titles, brands and categories." cta="Browse today’s deals" href="/search?q=deals" />
          ) : (
            <div className={`results ${phase} ${view === "grid" ? "pgrid" : ""}`} style={view === "list" ? { display: "grid", gap: 16 } : { gridTemplateColumns: undefined }}>
              {shown.map((p, i) => <div key={p.id + view} style={{ ["--i" as any]: i }}><ProductCard p={p} list={view === "list"} /></div>)}
            </div>
          )}
          {pages > 1 && (
            <nav className="pager" aria-label="Pagination">
              <button aria-label="Previous page" disabled={page === 1} onClick={() => setPage(page - 1)}><Icon name="chevL" size={18} /></button>
              {Array.from({ length: pages }).map((_, k) => <button key={k} aria-current={page === k + 1 ? "page" : undefined} onClick={() => setPage(k + 1)}>{k + 1}</button>)}
              <button aria-label="Next page" disabled={page === pages} onClick={() => setPage(page + 1)}><Icon name="chevR" size={18} /></button>
            </nav>
          )}
        </div>
      </div>
      {sheet && (
        <Sheet title="Filter" onClose={() => setSheet(false)}>
          <FilterPanel f={f} set={set} brands={brands} slug={slug} />
          <button className="btn btn-primary block" style={{ marginTop: 16 }} onClick={() => setSheet(false)}>Show {results.length} results</button>
        </Sheet>
      )}
    </div>
  );
}
