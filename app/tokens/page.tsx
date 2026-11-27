"use client";
import React from "react";
import { products } from "@/lib/data";
import { Icon, Stars } from "@/components/Icons";
import { ProductCard, SectionHead, Roll } from "@/components/ui";

function lum(hex: string) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const grade = (r: number) => (r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA Large" : "Fail");

const light = [
  ["Ink Navy", "#14213D", "Primary · headings, footer"], ["Sunset Coral", "#FF5A36", "Accent · CTA fills, logo dot"], ["Coral Ink", "#C93D1B", "Coral for text & prices on light"],
  ["Saffron", "#FFB703", "Deals, badges, stars"], ["Tea Green", "#2A9D8F", "In stock, delivered"], ["Tea Green Ink", "#1E7A6F", "Green text on light"],
  ["Danger", "#E63946", "Errors, low stock"], ["Danger Fill", "#C1121F", "Discount chip (white text)"], ["Paper", "#FAF8F5", "Page background"],
  ["Card", "#FFFFFF", "Cards"], ["Border", "#ECE7E1", "Hairlines"], ["Ice Blue", "#E8F1FB", "Skeletons, info chips"], ["Muted", "#6B7280", "Secondary text"],
];
const dark = [
  ["Background", "#0E1424", ""], ["Card", "#161E33", ""], ["Border", "#26304A", ""], ["Text", "#F4F1EC", ""], ["Muted", "#9AA3B5", ""],
  ["Coral", "#FF6F4F", ""], ["Saffron", "#FFC53D", ""], ["Tea Green", "#3BB8A8", ""], ["Ice Blue", "#1E2A44", ""],
];

function Swatch({ name, hex, role, bg }: { name: string; hex: string; role: string; bg: string }) {
  const onW = ratio(hex, "#FFFFFF"), onN = ratio(hex, "#14213D");
  const fg = onW > onN ? "#FFFFFF" : "#14213D";
  const vsBg = ratio(hex, bg);
  return (
    <div className="sw">
      <div className="c" style={{ background: hex, color: fg }}>Aa</div>
      <div className="i">
        <b>{name}</b>
        <span className="num">{hex}</span>
        {role && <span className="muted">{role}</span>}
        <span className="num">{fg === "#FFFFFF" ? "White" : "Navy"} text {Math.max(onW, onN).toFixed(2)}:1 · <b>{grade(Math.max(onW, onN))}</b></span>
        <span className="num muted">As text on page: {vsBg.toFixed(2)}:1 · {grade(vsBg)}</span>
      </div>
    </div>
  );
}

export default function Tokens() {
  return (
    <div className="container" style={{ paddingTop: 48, paddingBottom: 48, display: "grid", gap: 72 }}>
      <SectionHead over="DESIGN TOKENS" l1="One system." l2="Every screen." size="md" lede="Colours, type, spacing and components behind Pola. Contrast is checked live against WCAG 2.2." />

      <section aria-labelledby="c-l">
        <h2 id="c-l" style={{ fontSize: 28, marginBottom: 16 }}>Colour · light</h2>
        <div className="swatch-grid">{light.map(([n, h, r]) => <Swatch key={n} name={n} hex={h} role={r} bg="#FAF8F5" />)}</div>
        <p className="muted" style={{ marginTop: 12, maxWidth: 760 }}>Sunset Coral on white is 3.1:1, so coral text and prices use Coral Ink (#C93D1B, 4.75:1 on Paper). Coral buttons carry navy labels (5.15:1). Discount chips use Danger Fill with white (6.2:1).</p>
      </section>
      <section aria-labelledby="c-d">
        <h2 id="c-d" style={{ fontSize: 28, marginBottom: 16 }}>Colour · dark</h2>
        <div className="swatch-grid">{dark.map(([n, h, r]) => <Swatch key={n} name={n} hex={h} role={r} bg="#0E1424" />)}</div>
      </section>

      <section aria-labelledby="ty">
        <h2 id="ty" style={{ fontSize: 28, marginBottom: 16 }}>Type scale</h2>
        <div className="box" style={{ display: "grid", gap: 18 }}>
          {[["Display / 104 · Jakarta 800", 104, 800, "Find it all."], ["H1 / 88", 88, 800, "Big drops."], ["H2 / 64", 64, 800, "Short clock."], ["H3 / 34", 34, 800, "Everyday groceries"], ["Title / 22", 22, 700, "Order summary"], ["Body / 16 · Inter 400", 16, 400, "Phones, sarees, rice and air fryers from 40,000 trusted sellers."], ["Overline / 12 · 0.16em", 12, 700, "TODAY ONLY"]].map(([l, s, w, t]) => (
            <div key={l as string} style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 16, alignItems: "baseline", borderBottom: "1px solid var(--border)", paddingBottom: 14 }} className="ty-row">
              <span className="muted" style={{ fontSize: 14 }}>{l}</span>
              <span style={{ fontSize: `clamp(14px, ${(s as number) / 14}vw, ${s}px)`, fontWeight: w as number, fontFamily: (s as number) >= 22 ? "var(--f-head)" : "var(--f-body)", lineHeight: 1.05, letterSpacing: (s as number) === 12 ? ".16em" : (s as number) > 30 ? "-.035em" : 0, color: (s as number) === 12 ? "var(--coral-ink)" : undefined }}>{t}</span>
            </div>
          ))}
          <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 16 }} className="ty-row"><span className="muted" style={{ fontSize: 14 }}>Tabular numbers</span><span className="price num" style={{ fontSize: 28 }}>Rs. 4,990 · 01:11:11</span></div>
          <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 16 }} className="ty-row"><span className="muted" style={{ fontSize: 14 }}>Sinhala / Tamil</span><span style={{ fontSize: 24, fontWeight: 600 }}>සියල්ල සොයාගන්න. · எல்லாம் கிடைக்கும்.</span></div>
        </div>
      </section>

      <section aria-labelledby="sp" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
        <div className="box">
          <h2 id="sp" style={{ fontSize: 22, marginBottom: 12 }}>Spacing</h2>
          {[4, 8, 12, 16, 24, 32, 48, 64, 120].map((s) => <div key={s} style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 28 }}><span className="num muted" style={{ width: 44, fontSize: 14 }}>{s}px</span><i style={{ height: 12, width: s * 2, background: "var(--coral)", borderRadius: 3 }} /></div>)}
          <p className="muted" style={{ fontSize: 14, marginTop: 10 }}>Sections 120 / 72 · feeds 64 / 40 · 12-col grid, 1280 max, 24 gutters</p>
        </div>
        <div className="box">
          <h2 style={{ fontSize: 22, marginBottom: 12 }}>Radii</h2>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            {[["Input 12", 12], ["Card 16", 16], ["Tile 24", 24], ["Pill", 999]].map(([l, r]) => <div key={l as string} style={{ textAlign: "center", fontSize: 13 }}><div style={{ width: 72, height: 72, borderRadius: r as number, background: "var(--ice)", border: "2px solid var(--text)" }} /><span className="muted">{l}</span></div>)}
          </div>
        </div>
        <div className="box">
          <h2 style={{ fontSize: 22, marginBottom: 12 }}>Shadows</h2>
          <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
            {[["sm", "var(--shadow-sm)"], ["md", "var(--shadow-md)"], ["lg", "var(--shadow-lg)"], ["focus", "var(--glow)"]].map(([l, s]) => <div key={l} style={{ textAlign: "center", fontSize: 13 }}><div style={{ width: 72, height: 72, borderRadius: 16, background: "var(--card)", boxShadow: s }} /><span className="muted">{l}</span></div>)}
          </div>
        </div>
      </section>

      <section aria-labelledby="cmp">
        <h2 id="cmp" style={{ fontSize: 28, marginBottom: 16 }}>Components</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
          <div className="box" style={{ display: "grid", gap: 12, alignContent: "start" }}>
            <h3 style={{ fontSize: 18 }}>Buttons</h3>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button className="btn btn-primary"><Roll>Primary</Roll> <Icon name="arrow" size={18} className="arrow" /></button>
              <button className="btn btn-navy">Navy</button>
              <button className="btn btn-outline"><Roll>Outline wipe</Roll></button>
              <button className="btn btn-saffron">Deal</button>
              <button className="btn btn-ghost">Ghost</button>
              <button className="btn btn-primary" disabled>Disabled</button>
            </div>
          </div>
          <div className="box" style={{ display: "grid", gap: 12, alignContent: "start" }}>
            <h3 style={{ fontSize: 18 }}>Inputs</h3>
            <div className="field"><label htmlFor="t1">Mobile number</label><input id="t1" className="input" placeholder="077 123 4567" /></div>
            <div className="field"><label htmlFor="t2">District</label><select id="t2" className="select"><option>Colombo</option><option>Kandy</option></select></div>
            <label className="check"><input type="checkbox" defaultChecked /> Cash on delivery</label>
          </div>
          <div className="box" style={{ display: "grid", gap: 12, alignContent: "start" }}>
            <h3 style={{ fontSize: 18 }}>Chips & badges</h3>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><button className="chip">Phones</button><button className="chip on">Selected</button><span className="chip on">Free delivery <button className="x" aria-label="Remove"><Icon name="x" size={14} /></button></span></div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><span className="badge badge-off">-32%</span><span className="badge badge-deal">Flash</span><span className="badge badge-ok">In stock</span><span className="badge badge-low">3 left</span><span className="badge badge-info">COD</span><span className="badge badge-mall">Mall</span></div>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}><Stars value={4.6} size={20} /> <b>4.6</b> <span className="muted">Rating stars</span></div>
            <div><span className="price" style={{ fontSize: 22 }}>Rs. 4,990</span> <span className="old num">Rs. 6,990</span> <span className="badge badge-off">-29%</span></div>
          </div>
          <div style={{ display: "grid", gap: 12 }}>
            <h3 style={{ fontSize: 18 }}>Product card</h3>
            <div style={{ maxWidth: 260 }}><ProductCard p={products[2]} /></div>
          </div>
          <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
            <h3 style={{ fontSize: 18 }}>Voucher</h3>
            <div className="voucher"><div className="v-val"><b className="num">Rs. 500</b><small>OFF</small></div><div className="v-body"><strong>Rs. 500 off over Rs. 5,000</strong><span className="muted">All categories</span><button className="btn btn-navy sm" style={{ justifySelf: "start" }}>Collect</button></div></div>
          </div>
        </div>
      </section>
      <style>{`@media (max-width:767px){.ty-row{grid-template-columns:1fr !important;gap:4px !important}}`}</style>
    </div>
  );
}
