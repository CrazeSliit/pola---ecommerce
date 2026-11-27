"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { productById, sellerById, formatLKR } from "@/lib/data";
import { Icon } from "@/components/Icons";
import { EmptyState, Img, SectionHead } from "@/components/ui";
import { FREE_AT, SummaryRows, VOUCHERS, collectedToCode } from "@/components/Summary";

export default function CartPage() {
  const { cart, setQty, removeItem, toggleSelect, selectAll, subtotal, toast, collected, toggleWish } = useStore();
  const [code, setCode] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [err, setErr] = useState("");
  if (cart.length === 0)
    return <div className="container"><EmptyState kind="cart" title="Your cart is empty." line="Find something you’ll love. Cash on delivery works everywhere." cta="Start shopping" href="/" /></div>;

  const groups = cart.reduce<Record<string, typeof cart>>((g, it) => { const s = productById(it.id).seller; (g[s] ||= []).push(it); return g; }, {});
  const all = cart.every((i) => i.selected);
  const left = Math.max(0, FREE_AT - subtotal);
  const apply = (c: string) => {
    const k = c.trim().toUpperCase();
    if (!VOUCHERS[k]) { setErr("That code isn’t valid. Try POLA500, FREESHIP or BANK10."); return; }
    setErr(""); setCode(k); toast(`Voucher ${k} applied`);
  };

  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 40 }}>
      <SectionHead over="YOUR CART" l1="Almost yours." l2="Check and go." size="sm" />
      <div className="two-col">
        <div style={{ display: "grid", gap: 16 }}>
          <div className="box" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 20px" }}>
            <label className="check"><input type="checkbox" checked={all} onChange={(e) => selectAll(e.target.checked)} /> <b>Select all ({cart.length})</b></label>
            <span className="muted" style={{ fontSize: 14 }}>{Object.keys(groups).length} sellers</span>
          </div>
          <div className="box">
            <p style={{ fontWeight: 600, marginBottom: 8 }}>{left > 0 ? <>Add <span className="coral num">{formatLKR(left)}</span> more for free delivery</> : <span className="green">You’ve unlocked free delivery ✓</span>}</p>
            <div className="progress"><i style={{ width: `${Math.min(100, (subtotal / FREE_AT) * 100)}%` }} /></div>
          </div>
          {Object.entries(groups).map(([sid, items]) => {
            const s = sellerById(sid);
            const gAll = items.every((i) => i.selected);
            return (
              <section key={sid} className="box" aria-label={`Items from ${s.name}`}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, paddingBottom: 8 }}>
                  <label className="check"><input type="checkbox" checked={gAll} onChange={() => items.forEach((i) => i.selected === gAll && toggleSelect(i.id))} aria-label={`Select all from ${s.name}`} /></label>
                  <span style={{ width: 32, height: 32, borderRadius: 10, background: s.color, color: s.color === "#FFB703" ? "#14213D" : "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800 }}>{s.initials}</span>
                  <Link href={`/shop/${s.id}`} style={{ fontWeight: 700 }}>{s.name}</Link>
                  <span className="badge badge-ok">Verified</span>
                </div>
                {items.map((it) => {
                  const p = productById(it.id);
                  return (
                    <div key={it.id} className="cart-line">
                      <label className="check"><input type="checkbox" checked={it.selected} onChange={() => toggleSelect(it.id)} aria-label={`Select ${p.title}`} /></label>
                      <Link href={`/product/${p.id}`} className="im"><Img id={p.img} w={200} alt="" /></Link>
                      <div style={{ minWidth: 0 }}>
                        <Link href={`/product/${p.id}`} style={{ fontWeight: 500, display: "block" }}>{p.title}</Link>
                        <p className="muted" style={{ fontSize: 14 }}>{[it.size && `Size ${it.size}`, p.cod && "COD", p.free && "Free delivery"].filter(Boolean).join(" · ")}</p>
                        <div style={{ display: "flex", gap: 8, alignItems: "baseline", marginTop: 4 }}>
                          <span className="price">{formatLKR(p.price)}</span>
                          {p.old && <span className="old num" style={{ fontSize: 13 }}>{formatLKR(p.old)}</span>}
                        </div>
                      </div>
                      <div className="end" style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "flex-end", flexWrap: "wrap" }}>
                        <div className="stepper">
                          <button aria-label="Decrease" onClick={() => setQty(it.id, it.qty - 1)}>−</button>
                          <output aria-live="polite">{it.qty}</output>
                          <button aria-label="Increase" onClick={() => setQty(it.id, it.qty + 1)}>+</button>
                        </div>
                        <button className="icon-btn" aria-label="Move to wishlist" onClick={() => { toggleWish(p.id); removeItem(p.id); }}><Icon name="heart" /></button>
                        <button className="icon-btn" aria-label={`Remove ${p.title}`} onClick={() => { removeItem(it.id); toast("Removed from cart", "info"); }}><Icon name="trash" /></button>
                      </div>
                    </div>
                  );
                })}
              </section>
            );
          })}
        </div>
        <aside className="summary box" aria-label="Order summary">
          <h2 style={{ fontSize: 22, marginBottom: 12 }}>Order summary</h2>
          <form onSubmit={(e) => { e.preventDefault(); apply(input); }} style={{ display: "flex", gap: 8, marginBottom: 6 }}>
            <label htmlFor="vc" className="sr-only">Voucher code</label>
            <input id="vc" className="input" placeholder="Voucher code" value={input} onChange={(e) => setInput(e.target.value)} aria-invalid={!!err} aria-describedby="vc-err" />
            <button className="btn btn-navy sm">Apply</button>
          </form>
          {err && <p id="vc-err" style={{ color: "var(--danger-fill)", fontSize: 14 }}>{err}</p>}
          {collected.length > 0 && (
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "8px 0" }}>
              {collected.map((c) => collectedToCode[c]).filter(Boolean).map((c) => (
                <button key={c} className={`chip ${code === c ? "on" : ""}`} style={{ minHeight: 36, fontSize: 13 }} onClick={() => apply(c)}>{code === c ? "✓ " : ""}{VOUCHERS[c].label}</button>
              ))}
            </div>
          )}
          {code && <p className="green" style={{ fontSize: 14, fontWeight: 600 }}>Applied: {VOUCHERS[code].label} <button className="btn btn-ghost sm" style={{ minHeight: 32, padding: "0 8px" }} onClick={() => setCode(null)}>Remove</button></p>}
          <div style={{ marginTop: 12 }}><SummaryRows code={code} shipFee={350} /></div>
          <Link href={`/checkout${code ? `?v=${code}` : ""}`} className="btn btn-primary block lg" style={{ marginTop: 16 }}>Checkout <Icon name="arrow" size={18} className="arrow" /></Link>
          <p className="muted" style={{ fontSize: 13, marginTop: 12, textAlign: "center" }}><Icon name="shield" size={14} /> Secure checkout · Cash on delivery available</p>
        </aside>
      </div>
    </div>
  );
}
