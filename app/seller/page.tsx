"use client";
import React, { useRef, useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { products, formatLKR } from "@/lib/data";
import { Icon } from "@/components/Icons";
import { Img } from "@/components/ui";
import { ThemeToggle } from "@/components/Header";

const FLOW = ["new", "packed", "shipped", "delivered"] as const;
const LABEL: Record<string, string> = { new: "New", packed: "Packed", shipped: "Shipped", delivered: "Delivered" };

export default function SellerCenter() {
  const { toast } = useStore();
  const [min, setMin] = useState(false);
  const [range, setRange] = useState<"7d" | "30d">("7d");
  const [orders, setOrders] = useState([
    { n: "PL-482913", c: "Nimal P.", city: "Colombo 03", item: "Digital Air Fryer 5.5L", amt: 22990, pay: "COD", s: "new" },
    { n: "PL-482877", c: "Fathima R.", city: "Batticaloa", item: "3-Seater Fabric Sofa", amt: 124990, pay: "Koko", s: "packed" },
    { n: "PL-482801", c: "Kasun D.", city: "Kandy", item: "Cotton Bedsheet Set – Queen", amt: 5990, pay: "Card", s: "shipped" },
    { n: "PL-482744", c: "Tharushi M.", city: "Kurunegala", item: "Accent Lounge Chair", amt: 32990, pay: "COD", s: "delivered" },
    { n: "PL-482690", c: "Ravi S.", city: "Galle", item: "Digital Air Fryer 5.5L", amt: 22990, pay: "Mintpay", s: "new" },
  ]);
  const [done, setDone] = useState<string[]>([]);
  const [imgs, setImgs] = useState(["1556911220-bff31c812dba", "1556909114-f6e7ad7d3136", "1586023492125-27b2c045efd7", "1555041469-a586c61ea9bc"]);
  const [dragI, setDragI] = useState<number | null>(null);
  const [overI, setOverI] = useState<number | null>(null);
  const [flash, setFlash] = useState(0);
  const [dz, setDz] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const advance = (n: string) => setOrders((os) => os.map((o) => {
    if (o.n !== n) return o;
    const i = FLOW.indexOf(o.s as any);
    const next = FLOW[Math.min(FLOW.length - 1, i + 1)];
    if (next !== o.s) toast(`${n} marked ${LABEL[next]}`);
    return { ...o, s: next };
  }));

  const upload = () => {
    setFlash((f) => f + 1);
    const pool = ["1567538096630-e0c55bd6374c", "1505693416388-ac5ce068fe85", "1513694203232-719a280e022f"];
    setImgs((a) => [...a, pool[a.length % pool.length]]);
    toast("Photo uploaded");
  };

  const data7 = [42, 58, 51, 77, 64, 92, 71], data30 = [310, 280, 355, 402, 388, 451, 470];
  const data = range === "7d" ? data7 : data30;
  const labels = range === "7d" ? ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"] : ["W1", "W2", "W3", "W4", "W5", "W6", "W7"];
  const maxV = Math.max(...data);
  const nav = [["chart", "Dashboard"], ["box", "Orders"], ["tag", "Products"], ["bolt", "Campaigns"], ["wallet", "Payouts"], ["chat", "Messages"], ["settings", "Settings"]];
  const tasks = ["Add 3 more product photos", "Reply to 2 buyer questions", "Join the Payday sale", "Verify payout bank account"];

  return (
    <div className="sc">
      <aside className={`sc-side ${min ? "min" : ""}`} aria-label="Seller Center">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "4px 8px 20px" }}>
          <Link href="/" className="logo" style={{ color: "#fff", fontSize: 26 }} aria-label="Pola home">{min ? "p" : "pola"}<span className="dot" /></Link>
        </div>
        <nav style={{ display: "grid", gap: 4 }}>
          {nav.map(([ic, l], i) => <a key={l} href="#" className={i === 0 ? "on" : ""} aria-current={i === 0 ? "page" : undefined} title={min ? l : undefined}><Icon name={ic} /><span className="lbl">{l}</span></a>)}
        </nav>
        <button className="nav" style={{ marginTop: "auto" }} onClick={() => setMin(!min)} aria-expanded={!min} aria-label={min ? "Expand sidebar" : "Collapse sidebar"}>
          <Icon name={min ? "chevR" : "chevL"} /><span className="lbl">Collapse</span>
        </button>
      </aside>

      <div>
        <header className="sc-top">
          <div style={{ flex: 1 }}>
            <p className="muted" style={{ fontSize: 13 }}>Seller Center</p>
            <h1 style={{ fontSize: 22 }}>Teak & Co. Living</h1>
          </div>
          <label htmlFor="sc-q" className="sr-only">Search orders</label>
          <input id="sc-q" className="input d-only" placeholder="Search orders, products…" style={{ maxWidth: 320, minHeight: 44 }} />
          <ThemeToggle />
          <button className="icon-btn" aria-label="Notifications, 3 new" onClick={() => toast("3 new orders since this morning", "info")}><Icon name="bell" /><span className="cart-badge">3</span></button>
          <Img id="1507003211169-0a1dd7228f2d" w={100} alt="Profile" style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover" }} />
        </header>

        <div style={{ padding: 28, display: "grid", gap: 20, maxWidth: 1400 }}>
          <div className="kpis">
            {[["Today’s sales", formatLKR(186430), "+12.4%", true], ["Orders", "38", "+6", true], ["Conversion", "3.8%", "+0.4 pts", true], ["Ship on time", "95%", "−1 pt", false]].map(([l, v, d, up]) => (
              <div key={l as string} className="kpi">
                <span className="muted" style={{ fontSize: 14, fontWeight: 600 }}>{l}</span>
                <b>{v}</b>
                <span className={up ? "badge badge-ok" : "badge badge-low"} style={{ marginTop: 6 }}>{d as string}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }} className="sc-row">
            <section className="box">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <h2 style={{ fontSize: 18 }}>Revenue (Rs. thousands)</h2>
                <div className="seg" role="group" aria-label="Range">
                  {(["7d", "30d"] as const).map((r) => <button key={r} aria-pressed={range === r} onClick={() => setRange(r)} style={{ padding: "0 12px", fontWeight: 700, fontSize: 13 }}>{r}</button>)}
                </div>
              </div>
              <div className="chart-bars" role="img" aria-label={`Revenue by ${range === "7d" ? "day" : "week"}: ${data.join(", ")} thousand rupees`}>
                {data.map((v, i) => (
                  <div key={i} className={v === maxV ? "hi" : ""}>
                    <span className="num" style={{ fontWeight: 700, color: "var(--text)" }}>{v}</span>
                    <i style={{ height: `${(v / maxV) * 150}px` }} />
                    <span>{labels[i]}</span>
                  </div>
                ))}
              </div>
            </section>
            <section className="box">
              <h2 style={{ fontSize: 18, marginBottom: 10 }}>Today’s to-dos</h2>
              {tasks.map((t) => {
                const on = done.includes(t);
                return (
                  <button key={t} onClick={() => setDone((d) => (on ? d.filter((x) => x !== t) : [...d, t]))} aria-pressed={on}
                    style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", minHeight: 48, border: 0, background: "transparent", textAlign: "left", borderBottom: "1px solid var(--border)" }}>
                    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden>
                      <circle cx="13" cy="13" r="11" fill={on ? "var(--green)" : "none"} stroke={on ? "var(--green)" : "var(--border)"} strokeWidth="2" style={{ transition: "all 200ms var(--ease)" }} />
                      {on && <path d="M8 13.5l3.5 3.5L18 10" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ strokeDasharray: 16, strokeDashoffset: 16, animation: "draw 250ms var(--ease) forwards" }} />}
                    </svg>
                    <span style={{ textDecoration: on ? "line-through" : "none", color: on ? "var(--muted)" : "var(--text)", transition: "color 150ms" }}>{t}</span>
                  </button>
                );
              })}
            </section>
          </div>

          <section className="box" style={{ overflowX: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <h2 style={{ fontSize: 18 }}>Recent orders</h2>
              <span className="muted" style={{ fontSize: 13 }}>Click a status to move it forward</span>
            </div>
            <table className="table">
              <thead><tr><th>Order</th><th>Buyer</th><th>Item</th><th>Payment</th><th style={{ textAlign: "right" }}>Amount</th><th>Status</th></tr></thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.n}>
                    <td className="num" style={{ fontWeight: 700 }}>{o.n}</td>
                    <td>{o.c}<div className="muted" style={{ fontSize: 13 }}>{o.city}</div></td>
                    <td>{o.item}</td>
                    <td><span className="badge badge-info">{o.pay}</span></td>
                    <td className="num" style={{ textAlign: "right", fontWeight: 700 }}>{formatLKR(o.amt)}</td>
                    <td><button className={`status ${o.s}`} onClick={() => advance(o.n)} aria-label={`${LABEL[o.s]}. Move to next status`}>{o.s === "delivered" && <Icon name="check" size={14} stroke={3} />}{LABEL[o.s]}</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="box">
            <h2 style={{ fontSize: 18, marginBottom: 4 }}>Product photos · Digital Air Fryer 5.5L</h2>
            <p className="muted" style={{ fontSize: 14, marginBottom: 14 }}>Drag to reorder. The first photo is your cover.</p>
            <div className="imgs-row" role="list">
              {imgs.map((im, i) => (
                <div key={im + i} role="listitem" className={`it ${overI === i ? "over" : ""}`} draggable
                  onDragStart={() => setDragI(i)} onDragOver={(e) => { e.preventDefault(); setOverI(i); }} onDragLeave={() => setOverI(null)}
                  onDrop={() => { if (dragI == null) return; setImgs((a) => { const b = [...a]; const [m] = b.splice(dragI, 1); b.splice(i, 0, m); return b; }); setDragI(null); setOverI(null); }}
                  onDragEnd={() => { setDragI(null); setOverI(null); }} style={{ opacity: dragI === i ? 0.4 : 1 }}>
                  <Img id={im} w={200} alt={`Photo ${i + 1}`} />
                  <span className="n">{i === 0 ? "Cover" : i + 1}</span>
                </div>
              ))}
              <div className={`dropzone ${dz ? "drag" : ""}`} style={{ width: 200 }}
                onDragOver={(e) => { e.preventDefault(); if (dragI == null) setDz(true); }} onDragLeave={() => setDz(false)}
                onDrop={(e) => { e.preventDefault(); setDz(false); if (dragI == null) upload(); }}>
                {flash > 0 && <span className="flash" key={flash} />}
                <Icon name="upload" />
                <span style={{ fontSize: 14 }}>Drop photos or</span>
                <button className="btn btn-outline sm" onClick={() => fileRef.current?.click()}>Browse</button>
                <input ref={fileRef} type="file" accept="image/*" hidden onChange={() => upload()} />
              </div>
            </div>
          </section>

          <section className="box">
            <h2 style={{ fontSize: 18, marginBottom: 12 }}>Top products</h2>
            <table className="table">
              <thead><tr><th>Product</th><th>Stock</th><th style={{ textAlign: "right" }}>Price</th><th style={{ textAlign: "right" }}>Sold (30d)</th></tr></thead>
              <tbody>
                {products.filter((p) => p.seller === "s7").map((p) => (
                  <tr key={p.id}>
                    <td><span style={{ display: "flex", gap: 10, alignItems: "center" }}><span style={{ position: "relative", width: 40, height: 40, borderRadius: 8, overflow: "hidden", background: "var(--ice)", flexShrink: 0 }}><Img id={p.img} w={100} alt="" /></span>{p.title}</span></td>
                    <td><span className={p.stock <= 8 ? "badge badge-low" : "badge badge-ok"}>{p.stock} left</span></td>
                    <td className="num" style={{ textAlign: "right" }}>{formatLKR(p.price)}</td>
                    <td className="num" style={{ textAlign: "right" }}>{Math.round(p.sold / 6)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      </div>
      <style>{`@media (max-width:1023px){.sc-row{grid-template-columns:1fr !important}}`}</style>
    </div>
  );
}
