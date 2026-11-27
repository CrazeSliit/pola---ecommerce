"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { products, sellers, avatars, u } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Icon, QR, Stars } from "../Icons";
import { Img, ProductCard, Reveal, SectionHead, SkeletonCard, Roll, useReveal } from "../ui";
import { HangingCard } from "../Hanging";

/* 12 TOP SELLERS */
export function SellerFront({ s }: { s: (typeof sellers)[0] }) {
  return (
    <>
      <div className="slot" />
      <div className="s-logo" style={{ background: s.color, color: s.color === "#FFB703" ? "#14213D" : "#fff" }}>{s.initials}</div>
      <div className="s-name">{s.name}</div>
      <div style={{ textAlign: "center", marginTop: 8 }}><span className="badge badge-ok"><Icon name="shield" size={14} /> Verified seller</span></div>
      <div className="s-id num">ID {s.code}</div>
      <p className="muted" style={{ textAlign: "center", marginTop: 4, fontSize: 15 }}><Icon name="pin" size={14} /> {s.city} · {s.years} years selling</p>
      <div className="s-stats">
        <div><b className="num">{s.rating}★</b><span>Seller rating</span></div>
        <div><b className="num">{s.positive}%</b><span>Positive feedback</span></div>
      </div>
      <span className="stripe" aria-hidden />
    </>
  );
}
export function SellerBack({ s }: { s: (typeof sellers)[0] }) {
  const { toast } = useStore();
  const [f, setF] = useState(false);
  return (
    <>
      <div className="slot" />
      <p style={{ fontFamily: "var(--f-head)", fontWeight: 700, fontSize: 19, lineHeight: 1.35 }}>“{s.quote}”</p>
      <p className="muted" style={{ marginTop: 12, fontSize: 14 }}>Sells: <b style={{ color: "var(--text)" }}>{s.cats}</b></p>
      <p className="muted" style={{ fontSize: 14 }}>Ships on time: <b className="green">{s.ship}%</b></p>
      <div style={{ marginTop: "auto", display: "grid", justifyItems: "center", gap: 8 }}>
        <div className="qr"><QR seed={s.code} /></div>
        <span className="muted" style={{ fontSize: 13 }}>Scan to visit shop</span>
        <div style={{ display: "flex", gap: 8 }}>
          <button className={`btn sm ${f ? "collected" : "btn-primary"}`} onClick={() => { setF(!f); if (!f) toast(`Following ${s.name}`); }}>{f ? "Following ✓" : "+ Follow"}</button>
          <Link href={`/shop/${s.id}`} className="btn btn-outline sm">Visit</Link>
        </div>
      </div>
    </>
  );
}

export function TopSellers() {
  const [i, setI] = useState(0);
  const s = sellers[i];
  const n = sellers.length;
  return (
    <section className="section" aria-labelledby="sell-h" style={{ overflow: "hidden" }}>
      <div className="container">
        <SectionHead over="TOP SELLERS" l1="The people" l2="behind the store." size="md" id="sell-h" lede="40,000 Sri Lankan shops sell on Pola. These are this month’s best rated." />
        <div className="hang-stage">
          <button className="round-btn dark hang-nav" aria-label="Previous seller" onClick={() => setI((i - 1 + n) % n)}><Icon name="chevL" /></button>
          <div key={s.id} style={{ animation: "fadeUp 400ms var(--ease)" }}>
            <HangingCard label={`Seller ID card for ${s.name}`} front={<SellerFront s={s} />} back={<SellerBack s={s} />} />
          </div>
          <button className="round-btn dark hang-nav" aria-label="Next seller" onClick={() => setI((i + 1) % n)}><Icon name="chevR" /></button>
        </div>
        <p className="hang-hint">Tap the card to turn it over. Drag it to give it a swing. <span className="num">{i + 1} / {n}</span></p>

        <div style={{ display: "flex", justifyContent: "center", marginTop: 56 }}>
          <HangingCard
            className="club" label="Pola Club membership card"
            front={
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ font: "800 26px var(--f-head)" }}>pola<span style={{ color: "var(--coral)" }}>.</span> club</span>
                  <span className="badge badge-deal">GOLD</span>
                </div>
                <div style={{ marginTop: "auto" }}>
                  <span style={{ opacity: .8, fontSize: 14 }}>Coins balance</span>
                  <div style={{ font: "800 40px/1.1 var(--f-head)" }} className="num">2,480 <span style={{ fontSize: 18, color: "var(--saffron)" }}>coins</span></div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, margin: "12px 0 6px", opacity: .9 }}><span>Gold</span><span>520 coins to Platinum</span></div>
                  <div className="tier-bar"><i style={{ width: "82%" }} /></div>
                </div>
              </>
            }
            back={
              <>
                <strong style={{ fontSize: 18 }}>Your Gold perks</strong>
                <ul style={{ margin: "12px 0 0", paddingLeft: 18, display: "grid", gap: 6, fontSize: 15 }}>
                  <li>Free delivery on 4 orders a month</li><li>Early access to flash sales</li><li>1 coin = Rs. 1 at checkout</li>
                </ul>
                <div style={{ marginTop: "auto", display: "flex", gap: 8 }}>
                  <span className="badge" style={{ background: "rgba(255,255,255,.12)", color: "#fff" }}>Silver</span>
                  <span className="badge badge-deal">Gold</span>
                  <span className="badge" style={{ background: "rgba(255,255,255,.12)", color: "#fff" }}>Platinum</span>
                </div>
              </>
            }
          />
        </div>
      </div>
    </section>
  );
}

/* 13 JUST FOR YOU */
export function JustForYou() {
  const [count, setCount] = useState(10);
  const [loading, setLoading] = useState(false);
  const [infinite, setInfinite] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);
  const pool = [...products].sort((a, b) => (a.id.charCodeAt(2) * 7 + a.id.charCodeAt(1)) % 11 - (b.id.charCodeAt(2) * 7 + b.id.charCodeAt(1)) % 11);
  const items = Array.from({ length: count }, (_, k) => pool[k % pool.length]);
  const more = () => {
    if (loading) return;
    setLoading(true);
    setTimeout(() => { setCount((c) => Math.min(c + 10, 80)); setLoading(false); }, 900);
  };
  useEffect(() => {
    if (!infinite || !sentinel.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && more(), { rootMargin: "400px" });
    io.observe(sentinel.current);
    return () => io.disconnect();
  });
  return (
    <section className="section feed" aria-labelledby="jfy-h">
      <div className="container">
        <SectionHead over="JUST FOR YOU" l1="Picked for you." l2="Fresh every visit." size="sm" id="jfy-h" />
        <Reveal className="pgrid">
          {items.map((p, k) => <div key={k} className="rv" style={{ ["--i" as any]: k % 5 }}><ProductCard p={p} /></div>)}
          {loading && Array.from({ length: 5 }).map((_, k) => <SkeletonCard key={`s${k}`} />)}
        </Reveal>
        <div ref={sentinel} style={{ display: "grid", placeItems: "center", marginTop: 40 }}>
          {!infinite && count < 80 && (
            <button className="btn btn-outline lg" onClick={() => { more(); setInfinite(true); }}><Roll>Load more</Roll> <Icon name="chevDown" size={18} /></button>
          )}
          {infinite && <p className="muted" aria-live="polite">{count >= 80 ? "You’ve seen it all for now." : "Loading more as you scroll…"}</p>}
        </div>
      </div>
    </section>
  );
}

/* 14 REVIEWS + GUIDES */
export function ReviewsGuides() {
  const reviews = [
    { n: "Nadeesha P.", c: "Kandy", r: 5, t: "Ordered the air fryer on Monday night, it came Wednesday morning and I paid the rider cash. Genuinely easy.", p: "Air fryer 5.5L", a: avatars[0] },
    { n: "Ravindu S.", c: "Galle", r: 5, t: "Phone was sealed with the local warranty card. Koko instalments meant I didn’t wait until payday.", p: "Galaxy A55", a: avatars[1] },
    { n: "Priya K.", c: "Jaffna", r: 4, t: "Delivery to Jaffna took four days, but the saree was beautiful and the colour matched the photos.", p: "Handloom saree", a: avatars[2] },
  ];
  return (
    <section className="section" aria-labelledby="rev-h">
      <div className="container">
        <SectionHead over="REVIEWS & GUIDES" l1="Real buyers." l2="Honest notes." size="md" id="rev-h" />
        <Reveal className="rg">
          <div style={{ display: "grid", gap: 16 }}>
            {reviews.map((r, i) => (
              <article key={r.n} className="review rv" style={{ ["--i" as any]: i }}>
                <div className="who">
                  <Img id={r.a} w={100} alt="" style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover" }} />
                  <div><strong>{r.n}</strong><div className="muted" style={{ fontSize: 14 }}>{r.c} · bought {r.p}</div></div>
                  <span style={{ marginLeft: "auto" }}><Stars value={r.r} size={16} /></span>
                </div>
                <p>{r.t}</p>
                <span className="badge badge-ok" style={{ justifySelf: "start" }}><Icon name="check" size={12} stroke={3} /> Verified purchase</span>
              </article>
            ))}
          </div>
          <div style={{ display: "grid", gap: 16 }}>
            {[
              { t: "Best phones under Rs. 60,000", d: "Seven picks we’d buy with our own money.", img: "1511707171634-5f897ff02aa9", href: "/category/mobiles" },
              { t: "Avurudu gift guide", d: "Hampers, sarees and sweets for the whole family.", img: "1549465220-1a8b9238cd48", href: "/category/gifts" },
            ].map((g, i) => (
              <Link key={g.t} href={g.href} className="guide rv" style={{ ["--i" as any]: i + 1 }}>
                <Img id={g.img} w={800} alt="" />
                <div className="gc">
                  <span className="badge badge-deal" style={{ alignSelf: "flex-start", marginBottom: 10 }}>Guide</span>
                  <h3>{g.t}</h3>
                  <span style={{ opacity: .85 }}>{g.d}</span>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* 15 FAQ */
export function FAQ() {
  const { toast } = useStore();
  const [open, setOpen] = useState(0);
  const qs = [
    ["How does cash on delivery work?", "Choose “Cash on delivery” at checkout. Pay the rider in cash or by LankaQR when your parcel arrives. It’s available in all 25 districts for orders up to Rs. 150,000."],
    ["What’s the returns and refunds policy?", "Return most items within 7 days of delivery, unused and in the original packing. Start a return from My Orders; we collect it free. Refunds reach your card or Pola wallet within 5 working days."],
    ["How long does delivery take?", "Colombo and suburbs: next day, often same day before noon. Major cities: 2–3 days. Rest of the island: 3–5 days. You’ll see the estimate for your district on every product page."],
    ["Can I pay in instalments?", "Yes. Koko and Mintpay split eligible orders into 3 interest-free payments. Selected bank cards offer 0% plans for 6–24 months on orders over Rs. 25,000."],
    ["What if I receive a fake product?", "Pola Mall items are guaranteed genuine. If any product turns out to be counterfeit, we refund double what you paid. Report it within 15 days from the order page."],
    ["How do I cancel an order?", "You can cancel free of charge until the seller marks it as “Packed”. Go to Account → Orders → Cancel. After that, refuse the parcel at the door or start a return."],
  ];
  const [sent, setSent] = useState(false);
  return (
    <section className="section" id="faq" aria-labelledby="faq-h">
      <div className="container faq">
        <div>
          <SectionHead over="FAQ" l1="Less hassle." l2="More you." size="md" id="faq-h" lede="Quick answers to what people ask most. Still stuck? Ask us." />
          <form className="box" style={{ display: "grid", gap: 14 }} onSubmit={(e) => { e.preventDefault(); setSent(true); toast("Thanks! We’ll reply within 2 hours."); }}>
            <h3 style={{ fontSize: 22 }}>Ask us anything</h3>
            <div className="field"><label htmlFor="q-name">Name</label><input id="q-name" className="input" required autoComplete="name" /></div>
            <div className="field"><label htmlFor="q-mail">Email</label><input id="q-mail" type="email" className="input" required autoComplete="email" /></div>
            <div className="field"><label htmlFor="q-q">Your question</label><textarea id="q-q" className="textarea" required /></div>
            <button className="btn btn-primary" type="submit" disabled={sent}>{sent ? "Sent ✓" : <>Send <Icon name="arrow" size={18} className="arrow" /></>}</button>
          </form>
        </div>
        <div style={{ paddingTop: 8 }}>
          {qs.map(([q, a], i) => (
            <div key={q} className={`acc ${open === i ? "open" : ""}`}>
              <h3><button aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>{q}<span className="plus" aria-hidden><Icon name="plus" size={20} /></span></button></h3>
              <div className="ap" id={`faq-${i}`} role="region"><div><p>{a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 16 APP DOWNLOAD */
export function AppDownload() {
  return (
    <section className="section feed" id="app" aria-labelledby="app-h">
      <Reveal className="container">
        <div className="app-block">
          <div className="phone rv" aria-hidden>
            <div className="scr">
              <div style={{ padding: "18px 14px 10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ font: "800 22px var(--f-head)" }}>pola<span style={{ color: "var(--coral)" }}>.</span></span>
                <Icon name="cart" size={20} />
              </div>
              <div style={{ margin: "0 14px", height: 38, borderRadius: 19, background: "var(--card)", border: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 8, padding: "0 12px", fontSize: 12, color: "var(--muted)" }}><Icon name="search" size={14} /> Search Pola</div>
              <div style={{ margin: 14, height: 110, borderRadius: 16, overflow: "hidden", position: "relative" }}><Img id="1542838132-92c53300491e" w={400} alt="" /></div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, margin: "0 14px" }}>
                {products.slice(2, 6).map((p) => (
                  <div key={p.id} style={{ background: "var(--card)", borderRadius: 12, overflow: "hidden", border: "1px solid var(--border)" }}>
                    <div style={{ position: "relative", aspectRatio: "1", background: "var(--ice)" }}><Img id={p.img} w={200} alt="" /></div>
                    <div style={{ padding: 6, fontSize: 11, fontWeight: 800, color: "var(--coral-ink)" }}>Rs. {p.price.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div>
            <SectionHead over="GET THE APP" l1="Shop on the go." l2="Rs. 300 off, first order." size="sm" id="app-h" lede="Track your rider live, get flash-sale alerts first, and pay with one tap." />
            <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }} className="rv">
              <div style={{ width: 132, padding: 10, background: "#fff", borderRadius: 16, border: "1px solid var(--border)" }}><QR seed="pola-app" /></div>
              <div style={{ display: "grid", gap: 10 }}>
                <a href="#" className="store-badge" aria-label="Download on the App Store"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8s-1.8-.8-3-.8C6.9 7.2 5.4 8.2 4.6 9.6c-1.7 2.9-.4 7.2 1.2 9.6.8 1.2 1.7 2.4 3 2.4 1.2 0 1.6-.8 3-.8s1.8.8 3 .8c1.3 0 2.1-1.2 2.9-2.3.9-1.3 1.3-2.6 1.3-2.7 0 0-2.6-1-2.6-4zM14.1 5.5c.6-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.1 1.8-1 2.8 1 .1 2.1-.5 2.8-1.3z" /></svg><span><small>Download on the</small><b>App Store</b></span></a>
                <a href="#" className="store-badge" aria-label="Get it on Google Play"><svg width="22" height="24" viewBox="0 0 22 24" aria-hidden><path d="M1 1l11 11L1 23z" fill="#2A9D8F" /><path d="M1 1l14.5 8.3L12 12z" fill="#FFB703" /><path d="M1 23l14.5-8.3L12 12z" fill="#FF5A36" /><path d="M15.5 9.3 20 12l-4.5 2.7L12 12z" fill="#E8F1FB" /></svg><span><small>Get it on</small><b>Google Play</b></span></a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* 17 CLOSING CTA */
export function ClosingCTA() {
  const [ref, shown] = useReveal<HTMLDivElement>(0.3);
  return (
    <section className="section feed" aria-labelledby="cta-h">
      <div className="container">
        <div ref={ref} className={`cta-block ${shown ? "revealed" : ""}`}>
          <span className="overline rv">READY WHEN YOU ARE.</span>
          <h2 className="headline md" id="cta-h" style={{ color: "#F4F1EC" }}>
            <span className="ln"><span>Your next find</span></span>
            <span className="ln ln2"><span>is one tap away.</span></span>
          </h2>
          <div className="rv" style={{ ["--i" as any]: 2, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/search?q=deals" className="btn btn-primary lg">Start shopping <Icon name="arrow" size={18} className="arrow" /></Link>
            <Link href="/seller" className="btn lg" style={{ border: "2px solid rgba(255,255,255,.4)", color: "#fff" }}>Sell on Pola</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export { u };
