"use client";
import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { productById, products, formatLKR } from "@/lib/data";
import { Icon } from "@/components/Icons";
import { EmptyState, Img, ProductCard, SectionHead } from "@/components/ui";
import { LangSwitch, ThemeToggle } from "@/components/Header";

const TABS = [["orders", "Orders", "box"], ["returns", "Returns", "ret"], ["wishlist", "Wishlist", "heart"], ["addresses", "Addresses", "pin"], ["club", "Pola Club", "coin"], ["settings", "Settings", "settings"]] as const;

function Account() {
  const sp = useSearchParams();
  const [tab, setTab] = useState<string>(sp.get("tab") || "orders");
  const { wish, toast } = useStore();
  const orders = [
    { n: "PL-482913", d: "27 Nov 2026", s: "Out for delivery", tone: "shipped", ids: ["p24", "p16"], total: 25270 },
    { n: "PL-471022", d: "14 Nov 2026", s: "Delivered", tone: "delivered", ids: ["p13"], total: 11990 },
    { n: "PL-455390", d: "02 Nov 2026", s: "Delivered", tone: "delivered", ids: ["p09", "p25", "p27"], total: 17970 },
  ];
  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 40 }}>
      <SectionHead over="MY ACCOUNT" l1="Ayubowan, Nimal." l2="Here’s your corner." size="sm" />
      <div className="acct">
        <nav className="side-nav" aria-label="Account">
          {TABS.map(([k, l, ic]) => <button key={k} aria-current={tab === k} onClick={() => setTab(k)}><Icon name={ic} size={20} /> {l}</button>)}
          <button onClick={() => toast("Signed out (demo)", "info")}><Icon name="logout" size={20} /> Sign out</button>
        </nav>
        <div key={tab} className="page-enter">
          {tab === "orders" && (
            <div style={{ display: "grid", gap: 16 }}>
              {orders.map((o) => (
                <article key={o.n} className="box">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                    <div><b className="num">{o.n}</b> <span className="muted">· {o.d}</span></div>
                    <span className={`status ${o.tone}`}>{o.s}</span>
                  </div>
                  <div style={{ display: "flex", gap: 10, margin: "14px 0", flexWrap: "wrap" }}>
                    {o.ids.map((id) => { const p = productById(id); return <Link key={id} href={`/product/${id}`} style={{ position: "relative", width: 72, height: 72, borderRadius: 12, overflow: "hidden", background: "var(--ice)" }}><Img id={p.img} w={160} alt={p.title} /></Link>; })}
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                    <span>Total <b className="price">{formatLKR(o.total)}</b></span>
                    <div style={{ display: "flex", gap: 8 }}>
                      {o.tone === "shipped" ? <Link href={`/track?n=${o.n}`} className="btn btn-primary sm">Track</Link> : <><button className="btn btn-outline sm" onClick={() => setTab("returns")}>Return</button><button className="btn btn-navy sm" onClick={() => toast("Added to cart again")}>Buy again</button></>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
          {tab === "returns" && <EmptyState kind="orders" title="No returns yet." line="If something isn’t right, start a return within 7 days of delivery." cta="View orders" href="/account?tab=orders" />}
          {tab === "wishlist" && (wish.length === 0
            ? <EmptyState kind="search" title="Nothing saved yet." line="Tap the heart on any product to keep it here." cta="Explore deals" href="/search?q=deals" />
            : <div className="pgrid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))" }}>{wish.map((id) => <ProductCard key={id} p={productById(id)} />)}</div>)}
          {tab === "addresses" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
              {[["Home", "42/1 Galle Road, Colombo 03", true], ["Amma’s place", "18 Temple Road, Kandy", false]].map(([t, a, def]) => (
                <div key={t as string} className="box"><div style={{ display: "flex", justifyContent: "space-between" }}><b>{t}</b>{def && <span className="badge badge-ok">Default</span>}</div><p className="muted" style={{ margin: "6px 0 12px" }}>Nimal Perera · 077 123 4567<br />{a}</p><button className="btn btn-outline sm">Edit</button></div>
              ))}
              <button className="box" style={{ borderStyle: "dashed", display: "grid", placeItems: "center", minHeight: 150, fontWeight: 700 }}><span><Icon name="plus" /> Add address</span></button>
            </div>
          )}
          {tab === "club" && (
            <div style={{ display: "grid", gap: 16 }}>
              <div className="box" style={{ background: "linear-gradient(150deg, #14213D, #24365f)", color: "#fff", border: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}><b style={{ fontSize: 20 }}>Pola Club · Gold</b><span className="badge badge-deal">GOLD</span></div>
                <div style={{ font: "800 48px/1.1 var(--f-head)", margin: "18px 0 6px" }} className="num">2,480 <span style={{ fontSize: 18, color: "#FFB703" }}>coins</span></div>
                <p style={{ opacity: .85, marginBottom: 10 }}>520 coins to Platinum · 1 coin = Rs. 1</p>
                <div className="tier-bar"><i style={{ width: "82%" }} /></div>
              </div>
              <div className="box"><b>Recent coins</b>{[["+120", "Order PL-482913"], ["+60", "Photo review"], ["−300", "Used at checkout"]].map(([a, b]) => <div key={b} className="sum-row"><span>{b}</span><b className={a.startsWith("+") ? "green num" : "num"}>{a}</b></div>)}</div>
            </div>
          )}
          {tab === "settings" && (
            <div className="box" style={{ display: "grid", gap: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span><b>Theme</b><br /><span className="muted" style={{ fontSize: 14 }}>Light or dark</span></span><ThemeToggle /></div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span><b>Language</b><br /><span className="muted" style={{ fontSize: 14 }}>English, සිංහල, தமிழ்</span></span><div style={{ background: "var(--navy)", color: "#fff", borderRadius: 999, padding: 2 }}><LangSwitch /></div></div>
              <label className="check" style={{ justifyContent: "space-between", display: "flex" }}><span><b>SMS updates</b></span><input type="checkbox" defaultChecked /></label>
              <label className="check" style={{ justifyContent: "space-between", display: "flex" }}><span><b>Flash-sale alerts</b></span><input type="checkbox" /></label>
            </div>
          )}
          {tab === "orders" && (
            <section style={{ marginTop: 40 }}>
              <h3 style={{ fontSize: 22, marginBottom: 16 }}>Buy it again</h3>
              <div className="rail">{products.slice(15, 22).map((p) => <ProductCard key={p.id} p={p} />)}</div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return <Suspense fallback={null}><Account /></Suspense>;
}
