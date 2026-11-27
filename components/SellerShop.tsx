"use client";
import React, { useState } from "react";
import Link from "next/link";
import { products, sellerById, avatars } from "@/lib/data";
import { Icon, Stars } from "./Icons";
import { Img, ProductCard, Reveal } from "./ui";
import { HangingCard } from "./Hanging";
import { SellerBack, SellerFront } from "./home/HomeC";

export function SellerShop({ id }: { id: string }) {
  const s = sellerById(id);
  const items = products.filter((p) => p.seller === s.id);
  const [tab, setTab] = useState(0);
  return (
    <div>
      <div style={{ position: "relative", height: 300, overflow: "hidden", background: "var(--navy)" }}>
        <Img id={s.banner} w={1800} alt="" eager style={{ width: "100%", height: "100%", objectFit: "cover", opacity: .55 }} />
        <div className="container" style={{ position: "absolute", inset: 0, display: "flex", alignItems: "flex-end", paddingBottom: 32, color: "#fff" }}>
          <div>
            <span className="overline" style={{ color: "#FFB703" }}>VERIFIED SELLER · {s.code}</span>
            <h1 className="headline md revealed" style={{ margin: "10px 0 6px", color: "#fff" }}>
              <span className="ln"><span>{s.name}.</span></span>
              <span className="ln ln2" style={{ color: "#FFB703" }}><span>{s.city}, since {2026 - s.years}.</span></span>
            </h1>
          </div>
        </div>
      </div>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", gap: 32, alignItems: "start" }} >
        <div style={{ paddingTop: 24 }}>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "center", marginBottom: 20 }}>
            <span><b className="num" style={{ fontSize: 22 }}>{s.rating}★</b> <span className="muted">rating</span></span>
            <span><b className="num" style={{ fontSize: 22 }}>{s.followers}</b> <span className="muted">followers</span></span>
            <span><b className="num" style={{ fontSize: 22 }}>{s.ship}%</b> <span className="muted">ship on time</span></span>
            <button className="btn btn-primary sm">+ Follow</button>
            <button className="btn btn-outline sm"><Icon name="chat" size={18} /> Chat</button>
          </div>
          <div className="tabs" role="tablist">
            {["Home", "All products", "Reviews"].map((t, i) => <button key={t} role="tab" aria-selected={tab === i} onClick={() => setTab(i)} style={{ boxShadow: tab === i ? "inset 0 -3px 0 var(--coral)" : "none" }}>{t}</button>)}
          </div>
          <div className="tabpanel" key={tab}>
            {tab < 2 ? (
              <Reveal className="pgrid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))" }}>
                {(tab === 0 ? items.slice(0, 8) : items).map((p, i) => <div key={p.id} className="rv" style={{ ["--i" as any]: i % 4 }}><ProductCard p={p} /></div>)}
              </Reveal>
            ) : (
              <div style={{ display: "grid", gap: 14, maxWidth: 720 }}>
                {[["Dilini W.", "Packed beautifully and arrived early. Will order again."], ["Mohamed A.", "Genuine product, seller replied within minutes."], ["Sanjeewa K.", "Good price compared to shops in town."]].map(([n, t], i) => (
                  <article key={n} className="review"><div className="who"><Img id={avatars[i]} w={100} alt="" style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover" }} /><strong>{n}</strong><span style={{ marginLeft: "auto" }}><Stars value={5} /></span></div><p>{t}</p></article>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="d-only" style={{ marginTop: -40, position: "relative", zIndex: 2 }}>
          <HangingCard label={`Seller ID card for ${s.name}`} front={<SellerFront s={s} />} back={<SellerBack s={s} />} />
        </div>
      </div>
      <div className="container" style={{ marginTop: 24 }}><Link href="/" className="link-arrow"><Icon name="arrowL" size={18} /> Back to Pola</Link></div>
    </div>
  );
}
