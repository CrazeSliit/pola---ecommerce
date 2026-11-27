"use client";
import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { productById, districts, formatLKR } from "@/lib/data";
import { Icon } from "@/components/Icons";
import { EmptyState, Img, SectionHead } from "@/components/ui";
import { SummaryRows, VOUCHERS } from "@/components/Summary";

const STEPS = ["Cart", "Address", "Delivery", "Payment", "Review"];
const SHIP = [
  { id: "std", t: "Standard", d: "2–4 working days", fee: 350 },
  { id: "exp", t: "Express", d: "Next working day", fee: 650 },
  { id: "same", t: "Same-day Colombo", d: "Order before 12pm", fee: 450 },
];
const PAY = [
  { id: "cod", t: "Cash on delivery", d: "Pay the rider in cash or LankaQR" },
  { id: "card", t: "Credit / debit card", d: "Visa, Mastercard, Amex" },
  { id: "koko", t: "Koko — 3 instalments", d: "Interest-free, approved in seconds" },
  { id: "mint", t: "Mintpay — 3 instalments", d: "Interest-free" },
  { id: "qr", t: "LankaQR", d: "Scan with any banking app" },
];

function Checkout() {
  const sp = useSearchParams();
  const router = useRouter();
  const { cart } = useStore();
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState<"fwd" | "back">("fwd");
  const [code, setCode] = useState<string | null>(sp.get("v"));
  const [addr, setAddr] = useState({ name: "Nimal Perera", phone: "077 123 4567", line: "42/1 Galle Road", city: "Colombo 03", district: "Colombo" });
  const [ship, setShip] = useState("std");
  const [pay, setPay] = useState("cod");
  const [placing, setPlacing] = useState(false);
  const sel = cart.filter((i) => i.selected);
  if (cart.length === 0) return <div className="container"><EmptyState kind="cart" title="Nothing to check out." line="Your cart is empty right now." cta="Start shopping" href="/" /></div>;

  const go = (n: number) => { setDir(n > step ? "fwd" : "back"); setStep(n); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const fee = SHIP.find((s) => s.id === ship)!.fee;

  const place = () => {
    setPlacing(true);
    setTimeout(() => router.push(`/order?n=PL-${Math.floor(100000 + Math.random() * 899999)}&pay=${pay}`), 900);
  };

  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 40 }}>
      <SectionHead over="CHECKOUT" l1="Nearly there." l2="Five quick steps." size="sm" />
      <nav className="cstep" aria-label="Checkout progress">
        <div className="line"><i style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }} /></div>
        <ol>
          {STEPS.map((s, i) => (
            <li key={s} className={i < step ? "done" : i === step ? "cur" : ""} aria-current={i === step ? "step" : undefined}>
              {i === 0 ? <Link href="/cart" className="c" aria-label="Back to cart"><Icon name="check" size={18} stroke={3} /></Link>
                : <button className="c" disabled={i > step} onClick={() => go(i)} aria-label={s} style={{ cursor: i > step ? "default" : "pointer" }}>{i < step ? <Icon name="check" size={18} stroke={3} /> : i}</button>}
              <span className="lb">{s}</span>
            </li>
          ))}
        </ol>
      </nav>

      <div className="two-col">
        <div className="box" style={{ overflow: "hidden" }}>
          <div key={step} className={`panel-slide ${dir === "back" ? "back" : ""}`} style={{ display: "grid", gap: 16 }}>
            {step === 1 && (
              <form onSubmit={(e) => { e.preventDefault(); go(2); }} style={{ display: "grid", gap: 14 }}>
                <h2 style={{ fontSize: 24 }}>Where should we deliver?</h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }} className="f2">
                  <div className="field"><label htmlFor="n">Full name</label><input id="n" className="input" required autoComplete="name" value={addr.name} onChange={(e) => setAddr({ ...addr, name: e.target.value })} /></div>
                  <div className="field"><label htmlFor="ph">Mobile number</label><input id="ph" className="input" required type="tel" autoComplete="tel" value={addr.phone} onChange={(e) => setAddr({ ...addr, phone: e.target.value })} /></div>
                </div>
                <div className="field"><label htmlFor="l1">Address</label><input id="l1" className="input" required autoComplete="street-address" value={addr.line} onChange={(e) => setAddr({ ...addr, line: e.target.value })} /></div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }} className="f2">
                  <div className="field"><label htmlFor="c">City</label><input id="c" className="input" required value={addr.city} onChange={(e) => setAddr({ ...addr, city: e.target.value })} /></div>
                  <div className="field"><label htmlFor="d">District</label><select id="d" className="select" value={addr.district} onChange={(e) => setAddr({ ...addr, district: e.target.value })}>{districts.map((d) => <option key={d}>{d}</option>)}</select></div>
                </div>
                <label className="check"><input type="checkbox" defaultChecked /> Save this address for next time</label>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <Link href="/cart" className="btn btn-ghost"><Icon name="arrowL" size={18} /> Cart</Link>
                  <button className="btn btn-primary">Continue to delivery <Icon name="arrow" size={18} className="arrow" /></button>
                </div>
              </form>
            )}
            {step === 2 && (
              <>
                <h2 style={{ fontSize: 24 }}>How fast do you need it?</h2>
                <fieldset style={{ border: 0, padding: 0, margin: 0, display: "grid", gap: 10 }}>
                  <legend className="sr-only">Delivery option</legend>
                  {SHIP.filter((s) => s.id !== "same" || addr.district === "Colombo").map((s) => (
                    <label key={s.id} className="radio-card">
                      <input type="radio" name="ship" checked={ship === s.id} onChange={() => setShip(s.id)} />
                      <span style={{ flex: 1 }}><b>{s.t}</b><span className="muted" style={{ display: "block", fontSize: 14 }}>{s.d} to {addr.district}</span></span>
                      <b className="num">{formatLKR(s.fee)}</b>
                    </label>
                  ))}
                </fieldset>
                <p className="muted" style={{ fontSize: 14 }}>Orders over Rs. 5,000 get standard delivery free.</p>
                <Nav back={() => go(1)} next={() => go(3)} label="Continue to payment" />
              </>
            )}
            {step === 3 && (
              <>
                <h2 style={{ fontSize: 24 }}>Pay your way.</h2>
                <fieldset style={{ border: 0, padding: 0, margin: 0, display: "grid", gap: 10 }}>
                  <legend className="sr-only">Payment method</legend>
                  {PAY.map((m) => (
                    <label key={m.id} className="radio-card">
                      <input type="radio" name="pay" checked={pay === m.id} onChange={() => setPay(m.id)} />
                      <span style={{ flex: 1 }}><b>{m.t}</b><span className="muted" style={{ display: "block", fontSize: 14 }}>{m.d}</span></span>
                      {m.id === "cod" && <span className="badge badge-ok">Most popular</span>}
                    </label>
                  ))}
                </fieldset>
                {pay === "card" && (
                  <div style={{ display: "grid", gap: 12, animation: "fadeUp 250ms var(--ease)" }}>
                    <div className="field"><label htmlFor="cn">Card number</label><input id="cn" className="input" inputMode="numeric" placeholder="1234 5678 9012 3456" autoComplete="cc-number" /></div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                      <div className="field"><label htmlFor="ce">Expiry</label><input id="ce" className="input" placeholder="MM / YY" autoComplete="cc-exp" /></div>
                      <div className="field"><label htmlFor="cv">CVV</label><input id="cv" className="input" placeholder="123" autoComplete="cc-csc" /></div>
                    </div>
                  </div>
                )}
                <div>
                  <p style={{ fontWeight: 700, marginBottom: 6 }}>Voucher</p>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {Object.entries(VOUCHERS).map(([k, v]) => <button key={k} className={`chip ${code === k ? "on" : ""}`} style={{ minHeight: 40, fontSize: 14 }} onClick={() => setCode(code === k ? null : k)} aria-pressed={code === k}>{code === k ? "✓ " : ""}{v.label}</button>)}
                  </div>
                </div>
                <Nav back={() => go(2)} next={() => go(4)} label="Review order" />
              </>
            )}
            {step === 4 && (
              <>
                <h2 style={{ fontSize: 24 }}>Check it all.</h2>
                <div className="box" style={{ background: "var(--paper)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><b>Deliver to</b><button className="btn btn-ghost sm" style={{ minHeight: 32 }} onClick={() => go(1)}>Edit</button></div>
                  <p>{addr.name} · {addr.phone}<br />{addr.line}, {addr.city}, {addr.district}</p>
                </div>
                <div className="box" style={{ background: "var(--paper)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><b>Delivery & payment</b><button className="btn btn-ghost sm" style={{ minHeight: 32 }} onClick={() => go(2)}>Edit</button></div>
                  <p>{SHIP.find((s) => s.id === ship)!.t} · {PAY.find((m) => m.id === pay)!.t}</p>
                </div>
                <div>
                  {sel.map((it) => { const p = productById(it.id); return (
                    <div key={it.id} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 0", borderTop: "1px solid var(--border)" }}>
                      <span style={{ position: "relative", width: 56, height: 56, borderRadius: 10, overflow: "hidden", background: "var(--ice)", flexShrink: 0 }}><Img id={p.img} w={120} alt="" /></span>
                      <span style={{ flex: 1, fontSize: 15 }}>{p.title} <span className="muted">× {it.qty}</span></span>
                      <span className="price num">{formatLKR(p.price * it.qty)}</span>
                    </div>
                  ); })}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <button className="btn btn-ghost" onClick={() => go(3)}><Icon name="arrowL" size={18} /> Back</button>
                  <button className="btn btn-primary lg" onClick={place} disabled={placing || sel.length === 0}>{placing ? "Placing order…" : <>Place order <Icon name="arrow" size={18} className="arrow" /></>}</button>
                </div>
              </>
            )}
          </div>
        </div>
        <aside className="summary box" aria-label="Order summary">
          <h2 style={{ fontSize: 22, marginBottom: 8 }}>Summary</h2>
          {code && <p className="badge badge-ok" style={{ marginBottom: 8 }}>{VOUCHERS[code]?.label}</p>}
          <SummaryRows code={code} shipFee={fee} />
          <p className="muted" style={{ fontSize: 13, marginTop: 12 }}><Icon name="shield" size={14} /> Your payment details are encrypted.</p>
        </aside>
      </div>
      <style>{`@media (max-width:767px){.f2{grid-template-columns:1fr !important}}`}</style>
    </div>
  );
  function Nav({ back, next, label }: { back: () => void; next: () => void; label: string }) {
    return (
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button className="btn btn-ghost" onClick={back}><Icon name="arrowL" size={18} /> Back</button>
        <button className="btn btn-primary" onClick={next}>{label} <Icon name="arrow" size={18} className="arrow" /></button>
      </div>
    );
  }
}

export default function CheckoutPage() {
  return <Suspense fallback={null}><Checkout /></Suspense>;
}
