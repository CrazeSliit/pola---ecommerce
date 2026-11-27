"use client";
import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { productById, formatLKR } from "@/lib/data";
import { Icon, Tuk } from "@/components/Icons";
import { Img, SectionHead } from "@/components/ui";

const STEPS = [
  { t: "Order placed", d: "Fri 27 Nov, 10:42 AM", ic: "check" },
  { t: "Packed at Pola hub", d: "Fri 27 Nov, 2:15 PM · Colombo 10 hub", ic: "box" },
  { t: "Handed to rider", d: "Sat 28 Nov, 8:05 AM · Pola Express", ic: "truck" },
  { t: "Out for delivery", d: "Sat 28 Nov, 9:30 AM · arriving 11:00–1:00", ic: "pin" },
  { t: "Delivered", d: "Expected today", ic: "home" },
];

function Track() {
  const sp = useSearchParams();
  const n = sp.get("n") || "PL-482913";
  const current = 3;
  const [filled, setFilled] = useState(-1);
  useEffect(() => {
    let i = -1;
    const id = setInterval(() => { i++; setFilled(i); if (i >= current) clearInterval(id); }, 450);
    return () => clearInterval(id);
  }, []);
  const items = ["p24", "p16"].map(productById);
  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 40 }}>
      <SectionHead over="TRACK ORDER" l1="Out for delivery." l2="Arriving today." size="sm" />
      <form className="box" style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 24, flexWrap: "wrap" }} onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="tn" style={{ fontWeight: 600 }}>Order number</label>
        <input id="tn" className="input" defaultValue={n} style={{ maxWidth: 260 }} />
        <button className="btn btn-navy sm">Track</button>
        <span className="badge badge-info" style={{ marginLeft: "auto" }}>Cash on delivery · {formatLKR(25270)}</span>
      </form>
      <div className="two-col" style={{ gridTemplateColumns: "7fr 5fr" }}>
        <div className="box">
          <h2 style={{ fontSize: 22, marginBottom: 24 }}>Order {n}</h2>
          <ol className="timeline">
            {STEPS.map((s, i) => (
              <li key={s.t} className={i < current && i <= filled ? "done" : i === current && filled >= current ? "cur" : i <= filled ? "done" : ""}>
                <span className="tl-fill" />
                <span className="dot"><Icon name={s.ic} size={18} /></span>
                <b style={{ display: "block", paddingTop: 8 }}>{s.t}</b>
                <span className="muted" style={{ fontSize: 14 }}>{s.d}</span>
                {i === current && filled >= current && <p className="badge badge-deal" style={{ marginTop: 8 }}>Live · 3 stops away</p>}
              </li>
            ))}
          </ol>
        </div>
        <div style={{ display: "grid", gap: 16, alignContent: "start" }}>
          <div className="box" style={{ position: "relative", overflow: "hidden", minHeight: 170, background: "var(--ice)" }} aria-label="Rider position">
            <svg viewBox="0 0 400 170" width="100%" height="170" aria-hidden>
              <path d="M20 140 C 120 140, 120 40, 220 60 S 330 140, 380 40" fill="none" stroke="var(--border)" strokeWidth="10" strokeLinecap="round" />
              <path d="M20 140 C 120 140, 120 40, 220 60" fill="none" stroke="var(--coral)" strokeWidth="10" strokeLinecap="round" strokeDasharray="4 14" />
              <circle cx="20" cy="140" r="9" fill="#14213D" /><circle cx="380" cy="40" r="11" fill="#2A9D8F" stroke="#fff" strokeWidth="3" />
            </svg>
            <div style={{ position: "absolute", left: "52%", top: 22, width: 64 }}><Tuk lights /></div>
          </div>
          <div className="box" style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <Img id="1500648767791-00dcc994a43e" w={120} alt="" style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover" }} />
            <div style={{ flex: 1 }}><b>Sunil · Pola Express</b><p className="muted" style={{ fontSize: 14 }}>Tuk-tuk WP QA-4821 · 4.9★</p></div>
            <a href="tel:0771234567" className="btn btn-primary sm">Call rider</a>
          </div>
          <div className="box">
            <b>Parcel details</b>
            <p className="muted" style={{ fontSize: 14, marginBottom: 8 }}>2 items · 3.4 kg · from Teak & Co. Living, Hill Leaf Pantry</p>
            {items.map((p) => (
              <div key={p.id} style={{ display: "flex", gap: 12, alignItems: "center", padding: "8px 0", borderTop: "1px solid var(--border)" }}>
                <span style={{ position: "relative", width: 52, height: 52, borderRadius: 10, overflow: "hidden", background: "var(--ice)", flexShrink: 0 }}><Img id={p.img} w={120} alt="" /></span>
                <Link href={`/product/${p.id}`} style={{ flex: 1, fontSize: 15 }}>{p.title}</Link>
              </div>
            ))}
          </div>
          <div className="box"><b>Delivering to</b><p className="muted">Nimal Perera · 42/1 Galle Road, Colombo 03</p></div>
        </div>
      </div>
      <style>{`@media (max-width:1023px){.two-col{grid-template-columns:1fr !important}}`}</style>
    </div>
  );
}

export default function TrackPage() {
  return <Suspense fallback={null}><Track /></Suspense>;
}
