"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { banners, categories, products, formatLKR } from "@/lib/data";
import { useStore } from "@/lib/store";
import { t } from "@/lib/i18n";
import { Icon } from "../Icons";
import { Img, ProductCard, Reveal, SectionHead, useReveal } from "../ui";
import { SearchBar } from "../SearchBar";
import { IsoScene } from "../IsoScene";

/* 01 HERO */
export function Hero() {
  const { lang } = useStore();
  const [ref, shown] = useReveal<HTMLDivElement>(0.05);
  const chips = ["Phones", "Groceries", "Saree", "Air fryer", "School bags"];
  return (
    <section className="hero" aria-labelledby="hero-h">
      <div className="container hero-grid">
        <div ref={ref} className={shown ? "revealed" : ""}>
          <span className="overline rv">{t("heroOver", lang)}</span>
          <h1 className="headline" id="hero-h">
            <span className="ln"><span>{t("hero1", lang)}</span></span>
            <span className="ln ln2"><span>{t("hero2", lang)}</span></span>
          </h1>
          <p className="lede rv" style={{ ["--i" as any]: 2 }}>{t("heroSub", lang)}</p>
          <div className="rv" style={{ ["--i" as any]: 3 }}><SearchBar variant="hero" /></div>
          <div className="hero-chips rv" style={{ ["--i" as any]: 4 }}>
            <span className="muted" style={{ fontWeight: 600, fontSize: 14, marginRight: 4 }}>Popular:</span>
            {chips.map((c) => <Link key={c} href={`/search?q=${encodeURIComponent(c)}`} className="chip">{c}</Link>)}
          </div>
          <div className="proof rv" style={{ ["--i" as any]: 5 }}>
            {["1M+ products", "Cash on delivery", "7-day easy returns", "25 districts"].map((x) => <span key={x}><Icon name="check" stroke={3} /> {x}</span>)}
          </div>
        </div>
        <IsoScene />
      </div>
    </section>
  );
}

/* 02 PROMO CAROUSEL */
export function PromoCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const sx = useRef<number | null>(null);
  const n = banners.length;
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((x) => (x + 1) % n), 5000);
    return () => clearInterval(id);
  }, [paused, n]);
  const go = (d: number) => setI((x) => (x + d + n) % n);
  return (
    <section className="section feed" aria-label="Promotions" style={{ paddingTop: 0 }}>
      <div className="container">
        <div
          className="carousel" aria-roledescription="carousel"
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
          onPointerDown={(e) => (sx.current = e.clientX)}
          onPointerUp={(e) => { if (sx.current == null) return; const dx = e.clientX - sx.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); sx.current = null; }}
        >
          {banners.map((b, k) => (
            <div key={k} className={`slide ${b.tone} ${k === i ? "on" : ""}`} aria-hidden={k !== i} role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${n}`}>
              <Img id={b.img} w={1600} alt="" eager={k === 0} />
              <div className="txt">
                <span className="overline">{b.overline}</span>
                <h3>{b.title}<span>{b.title2}</span></h3>
                <Link href={b.href} className="btn btn-primary" tabIndex={k === i ? 0 : -1}>{b.cta} <Icon name="arrow" size={18} className="arrow" /></Link>
              </div>
            </div>
          ))}
          <div className="car-ctrl">
            <div className="dots">
              {banners.map((_, k) => <button key={k} aria-label={`Go to slide ${k + 1}`} aria-current={k === i} onClick={() => setI(k)}><i /></button>)}
            </div>
            <button className="round-btn d-only" aria-label="Previous slide" onClick={() => go(-1)}><Icon name="chevL" /></button>
            <button className="round-btn d-only" aria-label="Next slide" onClick={() => go(1)}><Icon name="chevR" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 03 CATEGORY RING */
export function CategoryRing() {
  return (
    <section className="section feed" aria-label="Shop by category">
      <Reveal className="container">
        <div className="cat-ring">
          {categories.map((c, i) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className="cat-item rv" style={{ ["--i" as any]: i % 8 }}>
              <span className="ring"><span><Img id={c.img} w={200} alt="" /></span></span>
              {c.name}
            </Link>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* flip digit */
function FlipDigit({ v }: { v: string }) {
  const prev = useRef(v);
  const [old, setOld] = useState(v);
  useEffect(() => { if (prev.current !== v) { setOld(prev.current); prev.current = v; } }, [v]);
  return (
    <span className="flip" aria-hidden>
      <span className="card">{v}</span>
      <span className="leaf" key={v}><span>{old}</span></span>
    </span>
  );
}

export function Countdown({ seconds }: { seconds?: number }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const end = seconds != null ? Date.now() + seconds * 1000 : (() => { const d = new Date(); d.setHours(23, 59, 59, 999); return d.getTime(); })();
    const tick = () => setLeft(Math.max(0, Math.floor((end - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [seconds]);
  const s = left ?? 0;
  const hh = String(Math.floor(s / 3600)).padStart(2, "0"), mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0"), ss = String(s % 60).padStart(2, "0");
  return (
    <div className={`countdown ${left != null && left < 3600 ? "urgent" : ""}`} role="timer" aria-label={`Ends in ${hh} hours ${mm} minutes`}>
      <span className="lbl d-only">Ends in</span>
      {left == null ? <span className="skel" style={{ width: 220, height: 72 }} /> : (
        <>
          <FlipDigit v={hh[0]} /><FlipDigit v={hh[1]} /><span className="sep">:</span>
          <FlipDigit v={mm[0]} /><FlipDigit v={mm[1]} /><span className="sep">:</span>
          <FlipDigit v={ss[0]} /><FlipDigit v={ss[1]} />
        </>
      )}
    </div>
  );
}

/* 04 FLASH SALE */
export function FlashSale() {
  const items = products.filter((p) => p.old && p.stock < 25).slice(0, 10);
  return (
    <section className="section feed" id="deals" aria-labelledby="flash-h">
      <div className="container">
        <div className="flash-head">
          <SectionHead over="TODAY ONLY" l1="Big drops." l2="Short clock." size="md" id="flash-h" />
          <div style={{ marginBottom: 48 }}><Countdown /></div>
          <Link href="/search?q=deals" className="link-arrow" style={{ marginBottom: 56 }}>Shop all deals <Icon name="arrow" size={18} className="arrow" /></Link>
        </div>
        <Reveal className="rail">
          {items.map((p, i) => {
            const total = p.stock + Math.round(p.sold / 200) + 20;
            const pct = Math.round(((total - p.stock) / total) * 100);
            return (
              <div key={p.id} className="rv flash-card" style={{ ["--i" as any]: i % 6 }}>
                <ProductCard p={p} extra={
                  <div>
                    <div className="stock" aria-hidden><i style={{ ["--w" as any]: `${pct}%` }} /></div>
                    <div className="sold-line"><span className={p.stock <= 12 ? "coral" : "muted"}>{p.stock} left</span><span className="muted">{pct}% claimed</span></div>
                  </div>
                } />
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

/* 05 VOUCHERS */
export function Vouchers() {
  const { collected, collect } = useStore();
  const vs = [
    { id: "v500", val: "Rs. 500", sub: "OFF", title: "Rs. 500 off over Rs. 5,000", cond: "All categories · ends Sunday", tone: "" },
    { id: "vship", val: "FREE", sub: "SHIPPING", title: "Free shipping", cond: "No minimum · Pola Fresh & Mall", tone: "green" },
    { id: "vbank", val: "10%", sub: "BANK CARD", title: "Bank card 10% off", cond: "Selected credit cards · max Rs. 2,500", tone: "navy" },
    { id: "vapp", val: "Rs. 300", sub: "APP ONLY", title: "First app order", cond: "New app users · min Rs. 2,000", tone: "saffron" },
  ];
  return (
    <section className="section feed" aria-label="Vouchers">
      <Reveal className="container">
        <div className="vouchers">
          {vs.map((v, i) => {
            const got = collected.includes(v.id);
            return (
              <div key={v.id} className={`voucher ${v.tone} rv`} style={{ ["--i" as any]: i }}>
                <div className="v-val"><b className="num">{v.val}</b><small>{v.sub}</small></div>
                <div className="v-body">
                  <strong>{v.title}</strong>
                  <span className="muted">{v.cond}</span>
                  <button className={`btn sm ${got ? "collected" : "btn-navy"}`} style={{ justifySelf: "start", marginTop: 4 }} onClick={() => !got && collect(v.id)} aria-pressed={got}>
                    {got ? <><span className="ck">Collected ✓</span></> : "Collect"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}

export { formatLKR };
