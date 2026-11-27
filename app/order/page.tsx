"use client";
import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useStore, prefersReduced } from "@/lib/store";
import { productById, formatLKR } from "@/lib/data";
import { Icon, Tuk } from "@/components/Icons";
import { Img } from "@/components/ui";

function Confetti() {
  const bits = useMemo(() => Array.from({ length: 60 }, (_, i) => ({
    left: Math.random() * 100, dx: (Math.random() - 0.5) * 200, rot: Math.random() * 720, delay: Math.random() * 0.6,
    c: ["#FF5A36", "#FFB703", "#2A9D8F", "#14213D", "#E8F1FB"][i % 5],
  })), []);
  const [on, setOn] = useState(true);
  useEffect(() => { if (prefersReduced()) setOn(false); const id = setTimeout(() => setOn(false), 3200); return () => clearTimeout(id); }, []);
  if (!on) return null;
  return <div className="confetti" aria-hidden>{bits.map((b, i) => <i key={i} style={{ left: `${b.left}%`, background: b.c, animationDelay: `${b.delay}s`, ["--dx" as any]: `${b.dx}px`, ["--rot" as any]: `${b.rot}deg` }} />)}</div>;
}

function Confirm() {
  const sp = useSearchParams();
  const n = sp.get("n") || "PL-482913";
  const { cart, subtotal, selectAll } = useStore();
  const [snap] = useState(() => ({ items: cart.filter((i) => i.selected), total: subtotal }));
  useEffect(() => { /* demo: keep cart so the prototype stays explorable */ selectAll(true); }, [selectAll]);
  return (
    <div className="container section feed">
      <Confetti />
      <div className="confirm">
        <div style={{ position: "relative", height: 160, overflow: "hidden", borderRadius: 24, background: "var(--ice)", marginBottom: 24 }} aria-hidden>
          <svg viewBox="0 0 600 160" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} preserveAspectRatio="xMidYMid slice">
            <rect x="0" y="118" width="600" height="42" fill="var(--border)" />
            <line x1="0" y1="138" x2="600" y2="138" stroke="#fff" strokeWidth="3" strokeDasharray="18 14" />
            <rect x="30" y="38" width="140" height="80" fill="#FFFFFF" stroke="#14213D" strokeWidth="2" />
            <rect x="22" y="28" width="156" height="14" fill="#14213D" />
            <path d="M40 58h120l-8 14H48z" fill="#FF5A36" />
            <text x="72" y="104" fontFamily="Arial" fontWeight="800" fontSize="20" fill="#14213D">pola</text>
          </svg>
          <div style={{ position: "absolute", left: 160, bottom: 14, width: 96, animation: prefersReduced() ? "none" : "tukDrive 3s var(--ease) infinite" }}><Tuk /></div>
        </div>
        <svg viewBox="0 0 52 52" width="88" height="88" className="check-draw" style={{ margin: "0 auto", display: "block" }} aria-hidden>
          <circle cx="26" cy="26" r="24" fill="none" stroke="var(--coral)" strokeWidth="3" />
          <path d="M15 27l7 7 15-16" fill="none" stroke="var(--coral)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="overline" style={{ marginTop: 20 }}>ORDER CONFIRMED</span>
        <h1 className="headline md revealed" style={{ marginTop: 12 }}>
          <span className="ln"><span>Thank you.</span></span>
          <span className="ln ln2"><span>It’s on its way.</span></span>
        </h1>
        <p className="lede" style={{ margin: "0 auto" }}>Order <b className="num" style={{ color: "var(--text)" }}>{n}</b> is with the seller. We’ll SMS you when the rider leaves the hub.</p>
        <div className="box" style={{ textAlign: "left", margin: "32px 0" }}>
          {snap.items.slice(0, 4).map((it) => { const p = productById(it.id); return (
            <div key={it.id} style={{ display: "flex", gap: 12, alignItems: "center", padding: "8px 0" }}>
              <span style={{ position: "relative", width: 52, height: 52, borderRadius: 10, overflow: "hidden", background: "var(--ice)", flexShrink: 0 }}><Img id={p.img} w={120} alt="" /></span>
              <span style={{ flex: 1 }}>{p.title} <span className="muted">× {it.qty}</span></span>
              <span className="price">{formatLKR(p.price * it.qty)}</span>
            </div>
          ); })}
          <div className="sum-row total"><span>Paid {sp.get("pay") === "cod" ? "on delivery" : "now"}</span><span className="coral num">{formatLKR(snap.total + (snap.total >= 5000 ? 0 : 350))}</span></div>
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href={`/track?n=${n}`} className="btn btn-primary lg"><Icon name="truck" size={20} /> Track order</Link>
          <Link href="/" className="btn btn-outline lg">Continue shopping</Link>
        </div>
      </div>
    </div>
  );
}

export default function OrderPage() {
  return <Suspense fallback={null}><Confirm /></Suspense>;
}
