"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { productById, formatLKR, categories } from "@/lib/data";
import { Icon } from "./Icons";
import { Img, RollNum } from "./ui";
import { Header, TabBar, UtilityBar, Logo } from "./Header";

export const FREE_AT = 5000;

export function MiniCart() {
  const { miniOpen, setMiniOpen, cart, subtotal, setQty, removeItem } = useStore();
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!miniOpen) return;
    closeRef.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && setMiniOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [miniOpen, setMiniOpen]);
  if (!miniOpen) return null;
  const left = Math.max(0, FREE_AT - subtotal);
  return (
    <>
      <div className="scrim" onClick={() => setMiniOpen(false)} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Your cart">
        <div className="drawer-head">
          <h2 style={{ fontSize: 22 }}>Your cart</h2>
          <button ref={closeRef} className="icon-btn" aria-label="Close cart" onClick={() => setMiniOpen(false)}><Icon name="x" /></button>
        </div>
        <div className="drawer-body">
          <div style={{ marginBottom: 16 }}>
            <p style={{ fontWeight: 600, marginBottom: 8 }}>
              {left > 0 ? <>Add <span className="coral num">{formatLKR(left)}</span> more for free delivery</> : <span className="green">You’ve unlocked free delivery ✓</span>}
            </p>
            <div className="progress"><i style={{ width: `${Math.min(100, (subtotal / FREE_AT) * 100)}%` }} /></div>
          </div>
          {cart.length === 0 && <p className="muted">Your cart is empty.</p>}
          {cart.map((it) => {
            const p = productById(it.id);
            return (
              <div key={it.id} style={{ display: "grid", gridTemplateColumns: "72px 1fr auto", gap: 12, alignItems: "center", padding: "12px 0", borderTop: "1px solid var(--border)" }}>
                <span style={{ position: "relative", width: 72, height: 72, borderRadius: 12, overflow: "hidden", background: "var(--ice)" }}><Img id={p.img} w={160} alt="" /></span>
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontSize: 15, fontWeight: 500, lineHeight: 1.3, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{p.title}</p>
                  <span className="price" style={{ fontSize: 15 }}>{formatLKR(p.price)}</span>
                </div>
                <div style={{ display: "grid", justifyItems: "end", gap: 4 }}>
                  <div className="stepper" style={{ transform: "scale(.9)", transformOrigin: "right" }}>
                    <button aria-label="Decrease" onClick={() => setQty(it.id, it.qty - 1)}>−</button>
                    <output aria-live="polite">{it.qty}</output>
                    <button aria-label="Increase" onClick={() => setQty(it.id, it.qty + 1)}>+</button>
                  </div>
                  <button className="btn btn-ghost sm" style={{ minHeight: 32, padding: "0 8px", fontSize: 13 }} onClick={() => removeItem(it.id)}>Remove</button>
                </div>
              </div>
            );
          })}
        </div>
        <div className="drawer-foot">
          <div className="sum-row" style={{ fontWeight: 800, fontSize: 18 }}><span>Subtotal</span><RollNum value={subtotal} /></div>
          <Link href="/checkout" className="btn btn-primary block" onClick={() => setMiniOpen(false)}>Checkout <Icon name="arrow" size={18} className="arrow" /></Link>
          <Link href="/cart" className="btn btn-outline block" onClick={() => setMiniOpen(false)}>View cart</Link>
        </div>
      </aside>
    </>
  );
}

export function Toasts() {
  const { toasts } = useStore();
  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="toast">
          <span className={`ic ${t.tone === "info" ? "info" : ""}`}><Icon name={t.tone === "info" ? "heart" : "check"} size={16} stroke={3} /></span>
          {t.text}
        </div>
      ))}
    </div>
  );
}

export function CookieCard() {
  const { consent, setConsent } = useStore();
  const [show, setShow] = useState(false);
  useEffect(() => { const id = setTimeout(() => setShow(true), 1800); return () => clearTimeout(id); }, []);
  if (consent || !show) return null;
  return (
    <div className="cookie" role="dialog" aria-label="Cookie notice">
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <span style={{ fontSize: 0, width: 44, height: 44, borderRadius: 14, background: "var(--ice)", display: "grid", placeItems: "center", flexShrink: 0, color: "var(--coral-ink)" }}><Icon name="shield" /></span>
        <p style={{ fontWeight: 600 }}>We only remember your theme, language and cart.</p>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        <button className="btn btn-outline sm" style={{ flex: 1 }} onClick={() => setConsent("no")}>No thanks</button>
        <button className="btn btn-primary sm" style={{ flex: 1 }} onClick={() => setConsent("yes")}>Sounds good</button>
      </div>
    </div>
  );
}

export function RouteProgress() {
  const path = usePathname();
  const [w, setW] = useState(0);
  const [vis, setVis] = useState(false);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    setVis(true); setW(30);
    const a = setTimeout(() => setW(100), 120);
    const b = setTimeout(() => setVis(false), 520);
    const c = setTimeout(() => setW(0), 820);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    return () => { clearTimeout(a); clearTimeout(b); clearTimeout(c); };
  }, [path]);
  return <div className="route-bar" style={{ width: `${w}%`, opacity: vis ? 1 : 0 }} aria-hidden />;
}

export function Footer() {
  const [wide, setWide] = useState(true);
  useEffect(() => { setWide(window.matchMedia("(min-width: 1024px)").matches); }, []);
  const cols: [string, [string, string][]][] = [
    ["Shop", categories.slice(0, 6).map((c) => [c.name, `/category/${c.slug}`])],
    ["Help", [["Help centre", "/account"], ["Track order", "/track"], ["Returns & refunds", "/account?tab=returns"], ["Cash on delivery", "/#faq"], ["Contact us", "/#faq"]]],
    ["Sell", [["Sell on Pola", "/seller"], ["Seller Center", "/seller"], ["Pola Mall for brands", "/category/electronics"], ["Seller academy", "/seller"]]],
    ["About", [["About Pola", "/"], ["Careers", "/"], ["Pola Club", "/account?tab=club"], ["Design tokens", "/tokens"], ["Motion tokens", "/motion"]]],
  ];
  return (
    <footer className="footer">
      <div className="container">
        <div className="fcols">
          <div style={{ paddingBottom: 24 }}>
            <Logo light />
            <p style={{ marginTop: 14, maxWidth: 260 }}>Sri Lanka’s everyday market. Genuine products, paid your way, delivered to all 25 districts.</p>
          </div>
          {cols.map(([h, links]) => (
            <details key={h + wide} className="fcol" open={wide}>
              <summary><h4 style={{ margin: 0 }}>{h}</h4><Icon name="chevDown" size={18} className="m-only" /></summary>
              <ul>{links.map(([l, href]) => <li key={l}><Link href={href}>{l}</Link></li>)}</ul>
            </details>
          ))}
          <div className="fcol" style={{ paddingTop: 12 }}>
            <h4>Get the app</h4>
            <p style={{ fontSize: 14, marginBottom: 12 }}>Extra Rs. 300 off your first app order.</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <a href="#app" className="pay-ic" style={{ height: 44 }}>App Store</a>
              <a href="#app" className="pay-ic" style={{ height: 44 }}>Google Play</a>
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gap: 16, marginTop: 40 }}>
          <div>
            <h4>We accept</h4>
            <div className="icons">{["VISA", "Mastercard", "AMEX", "Koko", "Mintpay", "LankaQR", "Cash on delivery", "Frimi"].map((x) => <span key={x} className="pay-ic">{x}</span>)}</div>
          </div>
          <div>
            <h4>Delivery partners</h4>
            <div className="icons">{["Pola Express", "Domex", "Pronto", "Koombiyo", "SL Post"].map((x) => <span key={x} className="pay-ic" style={{ background: "rgba(255,255,255,.08)", color: "#fff" }}>{x}</span>)}</div>
          </div>
        </div>
        <div className="bottom">
          <span>© 2026 Pola Marketplace (Pvt) Ltd · Colombo, Sri Lanka</span>
          <div className="soc">
            {[["fb", "Facebook"], ["ig", "Instagram"], ["yt", "YouTube"], ["tt", "TikTok"]].map(([i, l]) => <a key={i} href="#" aria-label={l}><Icon name={i} /></a>)}
          </div>
          <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="link-arrow" style={{ color: "#fff" }}>Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const bare = path?.startsWith("/seller");
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <RouteProgress />
      {!bare && <UtilityBar />}
      {!bare && <Header />}
      <main id="main" key={path} className="page-enter">{children}</main>
      {!bare && <Footer />}
      <TabBar />
      <MiniCart />
      <Toasts />
      <CookieCard />
    </>
  );
}
