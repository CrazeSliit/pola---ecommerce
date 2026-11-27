"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { products, formatLKR } from "@/lib/data";
import { Icon, Tuk } from "@/components/Icons";
import { HeartButton, Img, Roll, RollNum, SectionHead } from "@/components/ui";
import { Countdown } from "@/components/home/HomeA";
import { HangingCard } from "@/components/Hanging";

function Demo({ n, title, code, children, interactive }: { n: string; title: string; code: string; children: (k: number) => React.ReactNode; interactive?: boolean }) {
  const [k, setK] = useState(0);
  return (
    <article className="demo">
      <div className="hd">
        <div><span className="overline" style={{ fontSize: 11 }}>{n}</span><h3 style={{ fontSize: 18, marginTop: 6 }}>{title}</h3></div>
        <button className="btn btn-outline sm" onClick={() => setK(k + 1)} aria-label={`Replay ${title}`}><Icon name="replay" size={16} /> Replay</button>
      </div>
      <div className="stage" key={k}>{children(k)}</div>
      <code>{code}</code>
      {interactive && <span className="muted" style={{ fontSize: 13 }}>Interactive: hover or tap inside the stage.</span>}
    </article>
  );
}

function Mover({ ease, dur = 700 }: { ease: string; dur?: number }) {
  const [go, setGo] = useState(false);
  useEffect(() => { const id = requestAnimationFrame(() => requestAnimationFrame(() => setGo(true))); return () => cancelAnimationFrame(id); }, []);
  return <span className="ball" style={{ transform: go ? "translateX(220px)" : "none", transition: `transform ${dur}ms ${ease}` }} />;
}

function Later({ children, delay = 60 }: { children: (on: boolean) => React.ReactNode; delay?: number }) {
  const [on, setOn] = useState(false);
  useEffect(() => { const id = setTimeout(() => setOn(true), delay); return () => clearTimeout(id); }, [delay]);
  return <>{children(on)}</>;
}

export default function MotionPage() {
  const { addToCart, toast, toggleTheme, setMiniOpen, theme } = useStore();
  const [reduced, setReduced] = useState(false);
  const [acc, setAcc] = useState(false);
  const [modal, setModal] = useState(false);
  const [step, setStep] = useState(1);
  const [total, setTotal] = useState(12480);
  const flyRef = useRef<HTMLDivElement>(null);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const p = products[2];

  return (
    <div className="container" style={{ paddingTop: 48, paddingBottom: 48 }}>
      <SectionHead over="MOTION TOKENS" l1="Move with purpose." l2="Never for show." size="md" lede="Every easing, duration and interaction used across Pola, live. Press Replay on any card." />
      <p className="badge badge-info" style={{ marginBottom: 24, fontSize: 14, padding: "8px 14px" }}>prefers-reduced-motion is <b>&nbsp;{reduced ? "ON" : "off"}</b>: {reduced ? "scrubs, sway, marquee and fly-to-cart are disabled; fades are 150ms." : "full motion."}</p>

      <h2 style={{ fontSize: 28, margin: "8px 0 16px" }}>Easing & duration</h2>
      <div className="demo-grid" style={{ marginBottom: 48 }}>
        <Demo n="EASE" title="Standard" code="cubic-bezier(0.22, 1, 0.36, 1)">{() => <Mover ease="var(--ease)" />}</Demo>
        <Demo n="EASE" title="Emphasis (overshoot)" code="cubic-bezier(0.34, 1.56, 0.64, 1)">{() => <Mover ease="var(--ease-emph)" />}</Demo>
        <Demo n="DURATION" title="150 · 250 · 400 · 700 · 1200" code="--d1 … --d5">{() => (
          <div style={{ display: "grid", gap: 8, width: "85%" }}>
            {[150, 250, 400, 700, 1200].map((d) => <Later key={d}>{(on) => <div style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 12 }}><span className="num" style={{ width: 40 }}>{d}</span><i style={{ height: 10, borderRadius: 5, background: "var(--coral)", width: on ? "100%" : "0%", transition: `width ${d}ms var(--ease)` }} /></div>}</Later>)}
          </div>
        )}</Demo>
      </div>

      <h2 style={{ fontSize: 28, margin: "8px 0 16px" }}>Interactions</h2>
      <div className="demo-grid">
        <Demo n="01" title="Scroll reveal" code="fade + 24px rise · 80ms stagger · once">{() => (
          <Later>{(on) => <div className={on ? "revealed" : ""} style={{ display: "flex", gap: 10 }}>{[0, 1, 2, 3].map((i) => <div key={i} className="rv" style={{ ["--i" as any]: i, width: 48, height: 64, borderRadius: 10, background: "var(--ice)", border: "1px solid var(--border)" }} />)}</div>}</Later>
        )}</Demo>
        <Demo n="02" title="Headline line reveal" code="mask slide-up · line 2 +120ms">{() => (
          <Later>{(on) => <h3 className={`headline sm ${on ? "revealed" : ""}`} style={{ fontSize: 34, margin: 0 }}><span className="ln"><span>Big drops.</span></span><span className="ln ln2"><span>Short clock.</span></span></h3>}</Later>
        )}</Demo>
        <Demo n="03" title="Text-roll hover" code="duplicated label slides up · 250ms" interactive>{() => (
          <div style={{ display: "flex", gap: 18, alignItems: "center" }}><a href="#" onClick={(e) => e.preventDefault()} style={{ fontWeight: 700 }}><Roll>Track order</Roll></a><button className="btn btn-navy sm"><Roll>Hover me</Roll></button></div>
        )}</Demo>
        <Demo n="04" title="Buttons" code="fill wipe · arrow +4px · press 0.97" interactive>{() => (
          <div style={{ display: "flex", gap: 10 }}><button className="btn btn-outline">Outline wipe</button><button className="btn btn-primary">Shop <Icon name="arrow" size={18} className="arrow" /></button></div>
        )}</Demo>
        <Demo n="05" title="Product card hover" code="zoom 1.04 · lift 4px · 2nd image · ATC bar · heart pop" interactive>{() => (
          <div className="pcard" style={{ width: 120, height: 120 }}><div className="media" style={{ height: 120 }}><Img id={p.img} w={300} alt="" /><Img id={p.img2} w={300} alt="" className="alt" /><HeartButton id={p.id} /></div></div>
        )}</Demo>
        <Demo n="06" title="Add to cart" code="thumbnail flies on a curve · badge bounces · drawer peeks">{() => (
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <div ref={flyRef} style={{ position: "relative", width: 72, height: 72, borderRadius: 12, overflow: "hidden", background: "var(--ice)" }}><Img id={p.img} w={200} alt="" /></div>
            <button className="btn btn-primary sm" onClick={() => addToCart(p.id, { from: flyRef.current })}>Add to cart</button>
          </div>
        )}</Demo>
        <Demo n="07" title="Search" code="focus glow · stagger suggestions · tuk loader">{() => (
          <Later delay={200}>{(on) => (
            <div style={{ width: "88%", display: "grid", gap: 6 }}>
              <div className="search-bar" style={{ height: 44, borderColor: on ? "var(--coral)" : undefined, boxShadow: on ? "var(--glow)" : "none", transition: "all 400ms var(--ease)" }}><span style={{ padding: "0 14px", flex: 1 }} className="muted">air fryer</span><span className="go" style={{ height: 36 }}><Tuk className="tuk-load" /></span></div>
              {on && [0, 1].map((i) => <div key={i} className="s-item" style={{ ["--i" as any]: i + 2, background: "var(--card)", border: "1px solid var(--border)", minHeight: 30, padding: "4px 10px", borderRadius: 10, fontSize: 13 }}>Digital Air Fryer {i ? "3.5L" : "5.5L"}</div>)}
              <style>{`.tuk-load{width:34px;height:26px;animation:spinTuk .6s ease-in-out infinite alternate}`}</style>
            </div>
          )}</Later>
        )}</Demo>
        <Demo n="08" title="Filters" code="results restagger · slider bounce · chips pop">{() => (
          <div style={{ display: "grid", gap: 12, justifyItems: "center" }}>
            <div style={{ display: "flex", gap: 6 }}>{["Samsung", "Under Rs. 60k", "COD"].map((c, i) => <span key={c} className="chip on pop" style={{ minHeight: 36, animationDelay: `${i * 80}ms`, fontSize: 13 }}>{c} <span className="x"><Icon name="x" size={12} /></span></span>)}</div>
            <div className="results in" style={{ display: "flex", gap: 6 }}>{[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ ["--i" as any]: i, width: 28, height: 36, borderRadius: 6, background: "var(--ice)", border: "1px solid var(--border)", display: "block" }} />)}</div>
          </div>
        )}</Demo>
        <Demo n="09" title="Flash-sale countdown" code="flip digits · pulses coral under 1 hour">{() => <div style={{ transform: "scale(.5)" }}><Countdown seconds={3599} /></div>}</Demo>
        <Demo n="10" title="Hanging card" code="sway ±3° 4s · flip rotateY 600ms · drag spring" interactive>{() => (
          <div style={{ transform: "scale(.32)", transformOrigin: "50% 0", position: "absolute", top: -6 }}>
            <HangingCard label="Demo card" front={<div style={{ display: "grid", placeItems: "center", height: "100%", font: "800 48px var(--f-head)" }}>Front</div>} back={<div style={{ display: "grid", placeItems: "center", height: "100%", font: "800 48px var(--f-head)", color: "var(--coral-ink)" }}>Back</div>} />
          </div>
        )}</Demo>
        <Demo n="11" title="Marquee & counters" code="40s linear loop · pause on hover · 1.2s count-up">{() => (
          <div style={{ width: "100%", display: "grid", gap: 8 }}>
            <div className="marquee" style={{ padding: 0 }}><div className="track" style={{ animationDuration: "12s" }}>{[0, 1].map((k) => <div key={k} className="item" style={{ fontSize: 22 }}>{["Cash on delivery", "Koko", "Free returns", "Genuine brands"].map((x) => <React.Fragment key={x}><span>{x}</span><span className="sep" /></React.Fragment>)}</div>)}</div></div>
            <Later>{(on) => <b style={{ font: "800 30px var(--f-head)", textAlign: "center" }} className="num">{on ? <CountTo /> : 0}</b>}</Later>
          </div>
        )}</Demo>
        <Demo n="12" title="Accordion" code="height 400ms · + rotates to ×">{() => (
          <div className={`acc ${acc ? "open" : ""}`} style={{ width: "88%", borderBottom: 0 }}>
            <h3 style={{ margin: 0 }}><button aria-expanded={acc} onClick={() => setAcc(!acc)} style={{ minHeight: 48, fontSize: 16 }}>How does COD work?<span className="plus" aria-hidden><Icon name="plus" size={18} /></span></button></h3>
            <div className="ap"><div><p style={{ paddingBottom: 6, fontSize: 14 }}>Pay the rider when it arrives.</p></div></div>
          </div>
        )}</Demo>
        <Demo n="13" title="Checkout stepper" code="line fills · panels slide · totals roll">{() => (
          <div style={{ width: "90%", display: "grid", gap: 10 }}>
            <div className="progress" style={{ height: 6 }}><i style={{ width: `${(step / 4) * 100}%`, background: "var(--coral)" }} /></div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span key={step} className="panel-slide" style={{ fontWeight: 700 }}>{["Cart", "Address", "Delivery", "Payment", "Review"][step]}</span>
              <span className="price"><RollNum value={total} /></span>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <button className="btn btn-ghost sm" onClick={() => setStep(Math.max(0, step - 1))}>Back</button>
              <button className="btn btn-navy sm" onClick={() => { setStep(Math.min(4, step + 1)); setTotal((t) => t - 500); }}>Next</button>
            </div>
          </div>
        )}</Demo>
        <Demo n="14" title="Order confirmation" code="tuk leaves hub · coral check draw · confetti">{() => (
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg viewBox="0 0 52 52" width="64" height="64" className="check-draw" aria-hidden><circle cx="26" cy="26" r="24" fill="none" stroke="var(--coral)" strokeWidth="3" /><path d="M15 27l7 7 15-16" fill="none" stroke="var(--coral)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <div style={{ width: 70, animation: "tukDrive 2.6s var(--ease) infinite" }}><Tuk /></div>
          </div>
        )}</Demo>
        <Demo n="15" title="Order tracking" code="steps fill one by one · current step pulses">{() => <MiniTimeline />}</Demo>
        <Demo n="16" title="Theme toggle" code="sun/moon morph · 400ms colour crossfade">{() => <button className="btn btn-navy" onClick={toggleTheme}>{theme === "dark" ? "☾ Dark" : "☀ Light"} · switch</button>}</Demo>
        <Demo n="17" title="Page transition" code="fade + 12px up 250ms · coral top bar">{() => (
          <div style={{ display: "grid", gap: 10, justifyItems: "center" }}>
            <div className="page-enter" style={{ padding: "10px 16px", background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, fontWeight: 700 }}>New page content</div>
            <Link href="/search?q=deals" className="link-arrow">Try a real navigation <Icon name="arrow" size={16} className="arrow" /></Link>
          </div>
        )}</Demo>
        <Demo n="18" title="Drawers, modals, sheets" code="slide from edge · modal 0.96→1 · skeleton shimmer">{() => (
          <div style={{ display: "grid", gap: 10, justifyItems: "center" }}>
            <div style={{ display: "flex", gap: 8 }}><button className="btn btn-outline sm" onClick={() => setMiniOpen(true)}>Drawer</button><button className="btn btn-outline sm" onClick={() => setModal(true)}>Modal</button></div>
            <div className="skel" style={{ width: 200, height: 16 }} />
          </div>
        )}</Demo>
        <Demo n="19" title="Toasts" code="slide in top-right / bottom · shrinking progress">{() => <button className="btn btn-primary sm" onClick={() => toast("Saved! This toast auto-dismisses.")}>Show toast</button>}</Demo>
        <Demo n="20" title="Reduced motion" code="@media (prefers-reduced-motion: reduce)">{() => (
          <p style={{ fontSize: 14, padding: 16, textAlign: "center" }}>No scrub, sway, marquee or fly-to-cart. Everything else becomes a simple 150ms fade. Turn on “Reduce motion” in your OS to preview.</p>
        )}</Demo>
      </div>

      {modal && (
        <>
          <div className="scrim" onClick={() => setModal(false)} />
          <div className="modal" role="dialog" aria-modal="true" aria-label="Example modal">
            <div>
              <h2 style={{ fontSize: 24, marginBottom: 8 }}>Scale 0.96 → 1</h2>
              <p className="muted" style={{ marginBottom: 16 }}>Modals fade in and scale up with the standard easing in 400ms.</p>
              <button className="btn btn-primary" onClick={() => setModal(false)} autoFocus>Got it</button>
            </div>
          </div>
        </>
      )}
      <p className="muted" style={{ marginTop: 40 }}>Total in demo 13: {formatLKR(total)}</p>
    </div>
  );
}

function CountTo() {
  const [v, setV] = useState(0);
  useEffect(() => { const t0 = performance.now(); let r = 0; const f = (t: number) => { const k = Math.min(1, (t - t0) / 1200); setV(Math.round(40000 * (1 - Math.pow(1 - k, 3)))); if (k < 1) r = requestAnimationFrame(f); }; r = requestAnimationFrame(f); return () => cancelAnimationFrame(r); }, []);
  return <>{v.toLocaleString()} sellers</>;
}

function MiniTimeline() {
  const [f, setF] = useState(-1);
  useEffect(() => { let i = -1; const id = setInterval(() => { i++; setF(i); if (i >= 2) clearInterval(id); }, 400); return () => clearInterval(id); }, []);
  return (
    <ol className="timeline" style={{ transform: "scale(.8)", transformOrigin: "left top", width: 220, marginTop: 30 }}>
      {["Packed", "Out for delivery", "Delivered"].map((s, i) => (
        <li key={s} className={i < 2 && i <= f ? "done" : i === 2 && f >= 2 ? "cur" : ""} style={{ paddingBottom: 18 }}>
          <span className="tl-fill" /><span className="dot"><Icon name="check" size={16} /></span><b style={{ display: "block", paddingTop: 8 }}>{s}</b>
        </li>
      ))}
    </ol>
  );
}
