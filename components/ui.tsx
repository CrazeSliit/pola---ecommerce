"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { u, formatLKR, pct, type Product } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Icon, Stars } from "./Icons";

/* Image with graceful fallback (hotlinked Unsplash photos) */
export function Img({ id, w = 600, h, alt, className, eager, style }: { id: string; w?: number; h?: number; alt: string; className?: string; eager?: boolean; style?: React.CSSProperties }) {
  const [err, setErr] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    // the SSR'd <img> can fail before hydration attaches onError
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setErr(true);
  }, []);
  if (err) return <span className={`img-fallback ${className || ""}`} style={style ? { ...style, position: "relative", display: "inline-grid", flexShrink: 0 } : undefined} role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}>{alt ? <span style={{ display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{alt}</span> : <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><rect x="3" y="5" width="18" height="14" rx="3" /><circle cx="9" cy="10" r="2" /><path d="m21 16-5-5-8 8" /></svg>}</span>;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={ref} src={u(id, w, h)} alt={alt} className={className} style={style} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setErr(true)} />
  );
}

/* Reveal: adds .revealed once in view (scroll reveal token) */
export function useReveal<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, shown] as const;
}

export function Reveal({ as: Tag = "div", className = "", children, ...rest }: { as?: any; className?: string; children: React.ReactNode; [k: string]: any }) {
  const [ref, shown] = useReveal<HTMLDivElement>();
  return (
    <Tag ref={ref} className={`${className} ${shown ? "revealed" : ""}`} {...rest}>
      {children}
    </Tag>
  );
}

/* Overline → two-line headline (each line ends with a full stop) → paragraph */
export function SectionHead({ over, l1, l2, lede, size = "", light, right, id }: { over: string; l1: string; l2: string; lede?: string; size?: "" | "md" | "sm"; light?: boolean; right?: React.ReactNode; id?: string }) {
  const [ref, shown] = useReveal<HTMLDivElement>(0.3);
  return (
    <div ref={ref} className={`sec-head ${right ? "row" : ""} ${shown ? "revealed" : ""}`}>
      <div>
        <span className="overline rv">{over}</span>
        <h2 className={`headline ${size}`} id={id}>
          <span className="ln"><span>{l1}</span></span>
          <span className={`ln ln2 ${light ? "light" : ""}`}><span>{l2}</span></span>
        </h2>
        {lede && <p className="lede rv" style={{ ["--i" as any]: 2 }}>{lede}</p>}
      </div>
      {right && <div className="rv" style={{ ["--i" as any]: 3 }}>{right}</div>}
    </div>
  );
}

export function Roll({ children }: { children: React.ReactNode }) {
  return (
    <span className="roll"><span>{children}</span><span aria-hidden>{children}</span></span>
  );
}

export function HeartButton({ id }: { id: string }) {
  const { wish, toggleWish } = useStore();
  const on = wish.includes(id);
  return (
    <button className={`heart ${on ? "on" : ""}`} aria-pressed={on} aria-label={on ? "Remove from wishlist" : "Add to wishlist"} onClick={(e) => { e.preventDefault(); toggleWish(id); }}>
      <Icon name={on ? "heartFill" : "heart"} />
      <span className="burst" />
    </button>
  );
}

export function ProductCard({ p, list, extra, i = 0 }: { p: Product; list?: boolean; extra?: React.ReactNode; i?: number }) {
  const { addToCart } = useStore();
  const mediaRef = useRef<HTMLDivElement>(null);
  const off = pct(p);
  return (
    <article className={`pcard ${list ? "list" : ""}`} style={{ ["--i" as any]: i }}>
      <div className="media" ref={mediaRef}>
        <Img id={p.img} w={500} alt={p.title} />
        <Img id={p.img2} w={500} alt="" className="alt" />
        <div className="tl">
          {off > 0 && <span className="badge badge-off">-{off}%</span>}
          {p.mall && <span className="badge badge-mall">Mall</span>}
        </div>
        <HeartButton id={p.id} />
        <div className="atc">
          <button className="btn btn-primary sm block" onClick={() => addToCart(p.id, { from: mediaRef.current })}>
            <Icon name="cart" size={18} /> <Roll>Add to cart</Roll>
          </button>
        </div>
      </div>
      <div className="body">
        <h3 className="title"><Link href={`/product/${p.id}`}>{p.title}</Link></h3>
        <div className="prow">
          <span className="price">{formatLKR(p.price)}</span>
          {p.old && <span className="old num">{formatLKR(p.old)}</span>}
        </div>
        <div className="meta"><span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Stars value={p.rating} /> {p.rating}</span><span>· {p.sold >= 1000 ? `${(p.sold / 1000).toFixed(1)}K` : p.sold} sold</span></div>
        <div className="tags">
          {p.free && <span className="badge badge-ok">Free delivery</span>}
          {p.cod && <span className="badge badge-info">COD</span>}
        </div>
        {extra}
      </div>
    </article>
  );
}

export function SkeletonCard() {
  return (
    <div className="pcard" aria-hidden>
      <div className="media skel" style={{ borderRadius: 0 }} />
      <div className="body">
        <div className="skel" style={{ height: 14 }} />
        <div className="skel" style={{ height: 14, width: "70%" }} />
        <div className="skel" style={{ height: 20, width: "45%", marginTop: 6 }} />
        <div className="skel" style={{ height: 12, width: "60%" }} />
      </div>
    </div>
  );
}

/* Count-up for stats */
export function CountUp({ to, suffix = "", decimals = 0, start }: { to: number; suffix?: string; decimals?: number; start: boolean }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setV(to);
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1200);
      const e = 1 - Math.pow(1 - k, 3);
      setV(to * e);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, to]);
  return <>{v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</>;
}

/* Number that rolls when it changes */
export function RollNum({ value, format = formatLKR }: { value: number; format?: (n: number) => string }) {
  return <span key={value} className="roller num">{format(value)}</span>;
}

export function EmptyState({ kind, title, line, cta, href }: { kind: "cart" | "search" | "orders"; title: string; line: string; cta: string; href: string }) {
  return (
    <div className="empty-state page-enter">
      <IsoEmpty kind={kind} />
      <h2>{title}</h2>
      <p className="muted">{line}</p>
      <Link href={href} className="btn btn-primary">{cta} <Icon name="arrow" size={18} className="arrow" /></Link>
    </div>
  );
}

function IsoEmpty({ kind }: { kind: "cart" | "search" | "orders" }) {
  return (
    <svg viewBox="0 0 220 170" aria-hidden>
      <path d="M110 150 20 100l90-50 90 50z" fill="var(--ice)" />
      {kind === "cart" && (
        <g stroke="#14213D" strokeWidth="2" strokeLinejoin="round">
          <path d="M70 70l60-30 30 16-60 30z" fill="#FFFFFF" />
          <path d="M70 70v30l30 16V86z" fill="#ECE7E1" />
          <path d="M100 86v30l60-30V56z" fill="#FFFFFF" />
          <circle cx="92" cy="128" r="7" fill="#14213D" /><circle cx="148" cy="100" r="7" fill="#14213D" />
          <path d="M160 56l18-10" />
          <path d="M115 58l20 -10" stroke="#FF5A36" strokeWidth="3" />
        </g>
      )}
      {kind === "search" && (
        <g stroke="#14213D" strokeWidth="2">
          <path d="M80 92l30-16 30 16-30 16z" fill="#FFB703" />
          <path d="M80 92v20l30 16v-20z" fill="#E0A000" />
          <path d="M110 108v20l30-16V92z" fill="#FFC53D" />
          <circle cx="132" cy="56" r="22" fill="#FFFFFF" strokeWidth="4" />
          <path d="M148 72l20 20" strokeWidth="7" strokeLinecap="round" stroke="#FF5A36" />
          <text x="124" y="64" fontSize="22" fontWeight="800" fill="#14213D" stroke="none" fontFamily="Arial">?</text>
        </g>
      )}
      {kind === "orders" && (
        <g stroke="#14213D" strokeWidth="2" strokeLinejoin="round">
          <path d="M70 80l40-22 40 22-40 22z" fill="#FFFFFF" />
          <path d="M70 80v34l40 22v-34z" fill="#ECE7E1" />
          <path d="M110 102v34l40-22V80z" fill="#FFFFFF" />
          <path d="M90 69l40 22" stroke="#FF5A36" strokeWidth="4" />
          <text x="118" y="122" fontSize="11" fontWeight="800" fill="#14213D" stroke="none" fontFamily="Arial">PL-00</text>
        </g>
      )}
    </svg>
  );
}
