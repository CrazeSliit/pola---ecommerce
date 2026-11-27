"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { products, productById, formatLKR } from "@/lib/data";
import { Icon, Tuk } from "../Icons";
import { CountUp, Img, Reveal, SectionHead, useReveal, Roll } from "../ui";

/* 06 BRAND STATEMENT */
export function BrandStatement() {
  const tiles = [
    { ic: "shield", h: "Genuine products", p: "Every Mall store is an authorised brand or distributor. If it’s fake, you get double your money back.", extra: null },
    { ic: "wallet", h: "Pay your way", p: "Cash on delivery islandwide, cards, LankaQR, or split it into instalments.", extra: ["COD", "Cards", "Koko", "Mintpay", "Instalments"] },
    { ic: "chat", h: "Help that answers", p: "Real people in Colombo, 7am to 11pm, in Sinhala, Tamil and English. Average reply: 2 minutes.", extra: null },
  ];
  return (
    <section className="section" aria-labelledby="brand-h">
      <div className="container">
        <SectionHead over="SHOP DIFFERENT. BY DESIGN." l1="Fair prices get noticed." l2="Real care brings you back." size="md" id="brand-h"
          lede="We built Pola around three promises. They’re the reason people come back." />
        <Reveal className="tiles3">
          {tiles.map((x, i) => (
            <article key={x.h} className="tile rv roll-host" style={{ ["--i" as any]: i }}>
              <span className="num-bg" aria-hidden>0{i + 1}</span>
              <span className="t-ic"><Icon name={x.ic} /></span>
              <h3><Roll>{x.h}</Roll></h3>
              <p className="muted">{x.p}</p>
              {x.extra && <div className="pays">{x.extra.map((e) => <span key={e} className="badge badge-info" style={{ fontSize: 13, padding: "6px 10px" }}>{e}</span>)}</div>}
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* 07 POLA MALL BENTO */
export function PolaMall() {
  const tiles = [
    { name: "Lanka Digital Hub", sub: "Official Samsung & Apple partner", img: "1498049794561-7780e7231661", href: "/shop/s1", big: true },
    { name: "Lumi Beauty", sub: "Authorised skincare", img: "1556228578-8c89e6adf883", href: "/shop/s8" },
    { name: "Stride Sports", sub: "Running & cricket", img: "1542291026-7eec264c27ff", href: "/shop/s5" },
    { name: "Teak & Co. Living", sub: "Solid wood furniture", img: "1586023492125-27b2c045efd7", href: "/shop/s7" },
    { name: "Ruhunu Looms", sub: "Handloom sarees", img: "1441986300917-64674bd600d8", href: "/shop/s4" },
  ];
  return (
    <section className="section" aria-labelledby="mall-h">
      <div className="container">
        <SectionHead over="POLA MALL" l1="Official brands." l2="Straight from the source." size="md" id="mall-h"
          right={<Link href="/category/electronics" className="btn btn-outline"><Roll>Visit Pola Mall</Roll> <Icon name="arrow" size={18} className="arrow" /></Link>} />
        <Reveal className="bento">
          {tiles.map((t, i) => (
            <Link key={t.name} href={t.href} className={`b rv ${t.big ? "big" : ""}`} style={{ ["--i" as any]: i }}>
              <Img id={t.img} w={t.big ? 1100 : 600} alt="" />
              <span className="badge badge-mall mall-tag">Mall</span>
              <div className="cap">
                <h3>{t.name}</h3>
                <span className="sub" style={{ opacity: .85 }}>{t.sub}</span>
                <p>Up to 40% off →</p>
              </div>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* 08 SHOP BY NEED */
export function ShopByNeed() {
  const rows = [
    { t: "Everyday groceries", d: "Rice, tea and fresh produce at supermarket prices, delivered tomorrow.", b: ["Rice & grains", "Ceylon tea", "Fresh fruit", "Bakery"], ids: ["p17", "p16", "p18"], href: "/category/groceries" },
    { t: "Tech & gadgets", d: "Phones, laptops and audio with local warranty and instalments.", b: ["Smartphones", "Laptops", "Earbuds", "Smart watches"], ids: ["p01", "p06", "p36"], href: "/category/electronics" },
    { t: "Fashion & beauty", d: "Handloom sarees to sneakers, plus authorised skincare.", b: ["Sarees", "Sneakers", "Skincare", "Handbags"], ids: ["p09", "p13", "p25"], href: "/category/women" },
    { t: "Home & living", d: "Furniture that gets carried upstairs and appliances that just work.", b: ["Sofas", "Air fryers", "Bedding", "Lighting"], ids: ["p21", "p24", "p23"], href: "/category/home" },
  ];
  const [open, setOpen] = useState(0);
  return (
    <section className="section" aria-labelledby="need-h">
      <div className="container">
        <SectionHead over="SHOP BY NEED" l1="Start with the job." l2="We’ll find the thing." size="md" id="need-h" lede="Four everyday reasons people open Pola. Pick one to see what’s popular." />
        <Reveal className="nlist">
          {rows.map((r, i) => {
            const on = open === i;
            return (
              <div key={r.t} className={`nrow rv ${on ? "open" : ""}`} style={{ ["--i" as any]: i }} onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setOpen(i)}>
                <div className="nrow-grid" onClick={() => setOpen(i)}>
                  <span className="n" aria-hidden>0{i + 1}</span>
                  <div><h3><button className="nrow-btn" aria-expanded={on} aria-controls={`need-${i}`} onClick={() => setOpen(i)}>{r.t}</button></h3><p className="desc">{r.d}</p></div>
                  <ul aria-label="Includes">{r.b.map((x) => <li key={x}>{x}</li>)}</ul>
                  <span className="go" aria-hidden><span className="round-btn dark" style={{ transform: on ? "rotate(-45deg)" : "none", transition: "transform 400ms var(--ease)" }}><Icon name="arrow" /></span></span>
                </div>
                <div className="panel" id={`need-${i}`}>
                  <div>
                    <div className="thumbs">
                      {r.ids.map((id, k) => {
                        const p = productById(id);
                        return (
                          <Link key={id} href={`/product/${id}`} className="thumb" style={{ ["--i" as any]: k }} tabIndex={on ? 0 : -1}>
                            <span className="im"><Img id={p.img} w={200} alt="" /></span>
                            <span><span style={{ display: "block", fontWeight: 500, fontSize: 15, lineHeight: 1.3 }}>{p.title}</span><span className="price">{formatLKR(p.price)}</span></span>
                          </Link>
                        );
                      })}
                    </div>
                    <div style={{ paddingBottom: 28, marginLeft: "calc(2 / 12 * 100%)" }} className="d-only">
                      <Link href={r.href} className="link-arrow" tabIndex={on ? 0 : -1}>Explore {r.t.toLowerCase()} <Icon name="arrow" size={18} className="arrow" /></Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

/* 09 HOW IT WORKS (pinned, tuk drives along the road) */
export function HowItWorks() {
  const outer = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setDesktop(mq.matches && !reduced);
    const onScroll = () => {
      const el = outer.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.75;
      setP(Math.max(0, Math.min(1, -r.top / Math.max(1, total) + 0.05)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const steps = [
    ["Search", "Type, tap a category, or snap a photo of what you want."],
    ["Add to cart", "Compare sellers, pick a size, and keep shopping."],
    ["Pay your way", "Cash on delivery, card, LankaQR, Koko or Mintpay."],
    ["Delivered", "Track it live. Most of the island in 2–4 days."],
  ];
  const reached = desktop ? Math.floor(p * 4.2) : 4;
  return (
    <div ref={outer} className="how" style={{ height: desktop ? "220vh" : "auto" }}>
      <section className="section how-pin" aria-labelledby="how-h">
        <div className="container">
          <SectionHead over="HOW IT WORKS" l1="Clear steps." l2="Easy shopping." size="md" id="how-h" lede="No account needed to browse. Four steps from idea to doorstep." />
          <div className="how-steps">
            <div className="how-road" aria-hidden>
              <svg viewBox="0 0 1000 24" preserveAspectRatio="none"><line x1="0" y1="12" x2="1000" y2="12" stroke="var(--border)" strokeWidth="4" strokeDasharray="2 14" strokeLinecap="round" /><line x1="0" y1="12" x2={1000 * p} y2="12" stroke="var(--coral)" strokeWidth="4" strokeDasharray="2 14" strokeLinecap="round" /></svg>
              <div className="how-tuk" style={{ left: `${p * 100}%` }}><Tuk className="" lights /></div>
            </div>
            {steps.map(([h, d], i) => (
              <div key={h} className={`step ${i < reached ? "reached" : ""}`}>
                <div className="bub">0{i + 1}</div>
                <div><h3>{h}</h3><p>{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* 10 STATS */
export function Stats() {
  const [ref, shown] = useReveal<HTMLDivElement>(0.3);
  const s = [
    { to: 1, suf: "M+", l: "products", d: 0 },
    { to: 40000, suf: "", l: "sellers", d: 0 },
    { to: 25, suf: "", l: "districts delivered", d: 0 },
    { to: 4.8, suf: "★", l: "app rating", d: 1 },
  ];
  return (
    <section className="section feed" aria-label="Pola in numbers">
      <div ref={ref} className={`container stats ${shown ? "revealed" : ""}`}>
        {s.map((x, i) => (
          <div key={x.l} className="stat rv" style={{ ["--i" as any]: i }}>
            <b><CountUp to={x.to} suffix={x.suf} decimals={x.d} start={shown} /></b>
            <span>{x.l}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* 11 DOUBLE MARQUEE */
export function Marquee() {
  const row1 = ["Mobiles", "Air fryers", "Handloom sarees", "School bags", "Ceylon tea", "Earbuds", "Sofas", "Cricket bats", "Skincare", "Avurudu hampers"];
  const row2 = ["Cash on delivery", "Free returns", "Koko", "Mintpay", "Same-day Colombo", "Genuine brands", "24/7 chat", "LankaQR", "Islandwide delivery"];
  const Row = ({ items, rev, link }: { items: string[]; rev?: boolean; link?: boolean }) => (
    <div className={`marquee ${rev ? "rev" : ""}`}>
      <div className="track">
        {[0, 1].map((k) => (
          <div key={k} className="item" aria-hidden={k === 1}>
            {items.map((x) => (
              <React.Fragment key={x}>
                {link ? <Link href={`/search?q=${encodeURIComponent(x)}`} tabIndex={k === 1 ? -1 : 0}>{x}</Link> : <span>{x}</span>}
                <span className="sep" />
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <section className="section feed" aria-label="Trending and perks" style={{ overflow: "hidden" }}>
      <Row items={row1} link />
      <Row items={row2} rev />
    </section>
  );
}

export { products };
