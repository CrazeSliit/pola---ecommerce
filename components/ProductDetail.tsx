"use client";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { products, productById, sellerById, categories, districts, deliveryDays, formatLKR, pct, avatars } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Icon, Stars } from "./Icons";
import { Img, ProductCard, Reveal, SectionHead, HeartButton, Roll } from "./ui";

export function ProductDetail({ id }: { id: string }) {
  const p = productById(id);
  const s = sellerById(p.seller);
  const cat = categories.find((c) => c.slug === p.cat)!;
  const { addToCart, toast } = useStore();
  const router = useRouter();
  const imgs = [p.img, p.img2, cat.img];
  const [cur, setCur] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const [color, setColor] = useState(p.colors?.[0]);
  const [size, setSize] = useState(p.sizes?.[2] ?? p.sizes?.[0]);
  const [qty, setQty] = useState(1);
  const [district, setDistrict] = useState("Colombo");
  const [tab, setTab] = useState(0);
  const [ink, setInk] = useState({ left: 0, width: 0 });
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const buyRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const [sticky, setSticky] = useState(false);
  const off = pct(p);

  useLayoutEffect(() => {
    const b = tabRefs.current[tab];
    if (b) setInk({ left: b.offsetLeft, width: b.offsetWidth });
  }, [tab]);

  useEffect(() => {
    const el = buyRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSticky(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const add = () => addToCart(p.id, { qty, color, size, from: mediaRef.current });
  const buy = () => { addToCart(p.id, { qty, color, size, silent: true }); router.push("/checkout"); };
  const tabs = ["Details", "Specs", `Reviews (${p.reviews.toLocaleString()})`, "Q&A"];
  const like = products.filter((x) => x.cat === p.cat && x.id !== p.id).concat(products.filter((x) => x.cat !== p.cat)).slice(0, 10);
  const dist = [72, 18, 6, 2, 2];

  return (
    <div className="container" style={{ paddingTop: 24 }}>
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link><Icon name="chevR" size={14} />
        <Link href={`/category/${cat.slug}`}>{cat.name}</Link><Icon name="chevR" size={14} />
        <span aria-current="page" style={{ color: "var(--text)", fontWeight: 600, maxWidth: 360, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.title}</span>
      </nav>

      <div className="pdp">
        <div className="gallery">
          <div className="thumbs" role="group" aria-label="Product images">
            {imgs.map((im, i) => (
              <button key={i} aria-pressed={cur === i} aria-label={`Image ${i + 1}`} onClick={() => setCur(i)}><Img id={im} w={200} alt="" /></button>
            ))}
          </div>
          <div
            ref={mediaRef} className={`zoom ${zoom ? "on" : ""}`}
            onMouseEnter={() => setZoom(true)} onMouseLeave={() => setZoom(false)}
            onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`); }}
          >
            <Img key={cur} id={imgs[cur]} w={1100} alt={p.title} eager style={{ transformOrigin: origin, animation: "fade 250ms var(--ease)" }} />
            <div style={{ position: "absolute", top: 14, left: 14, display: "flex", gap: 6 }}>
              {off > 0 && <span className="badge badge-off">-{off}%</span>}
              {p.mall && <span className="badge badge-mall">Pola Mall</span>}
            </div>
            <HeartButton id={p.id} />
          </div>
        </div>

        <div className="pinfo">
          <span className="overline">{p.brand}</span>
          <h1 style={{ marginTop: 10 }}>{p.title}</h1>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 12, flexWrap: "wrap", fontSize: 15 }}>
            <Stars value={p.rating} size={18} /> <b>{p.rating}</b>
            <a href="#tabs" className="muted" onClick={() => setTab(2)} style={{ textDecoration: "underline" }}>{p.reviews.toLocaleString()} ratings</a>
            <span className="muted">· {p.sold.toLocaleString()} sold</span>
          </div>

          <div className="price-block">
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
              <span className="big num">{formatLKR(p.price * qty)}</span>
              {p.old && <><span className="old num" style={{ fontSize: 18 }}>{formatLKR(p.old * qty)}</span><span className="badge badge-off">-{off}%</span></>}
            </div>
            <p style={{ marginTop: 10, fontSize: 15 }}>
              or <b className="num">{formatLKR(Math.ceil((p.price * qty) / 3))} × 3</b> with <span className="badge badge-info">Koko</span> or <span className="badge badge-info">Mintpay</span>, interest-free
            </p>
          </div>

          {p.colors && (
            <div style={{ marginBottom: 20 }}>
              <p style={{ fontWeight: 700, marginBottom: 8 }}>Colour</p>
              <div className="swatches" role="group" aria-label="Colour">
                {p.colors.map((c, i) => <button key={c} className="swatch" aria-pressed={color === c} aria-label={`Colour option ${i + 1}`} onClick={() => setColor(c)}><i style={{ background: c }} /></button>)}
              </div>
            </div>
          )}
          {p.sizes && (
            <div style={{ marginBottom: 20 }}>
              <p style={{ fontWeight: 700, marginBottom: 8 }}>Size <a href="#" className="muted" style={{ fontWeight: 500, fontSize: 14, marginLeft: 8, textDecoration: "underline" }}>Size guide</a></p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }} role="group" aria-label="Size">
                {p.sizes.map((z) => <button key={z} className="size-chip" aria-pressed={size === z} onClick={() => setSize(z)}>{z}</button>)}
              </div>
            </div>
          )}

          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20, flexWrap: "wrap" }}>
            <div>
              <p style={{ fontWeight: 700, marginBottom: 8 }}>Quantity</p>
              <div className="stepper">
                <button aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <output aria-live="polite">{qty}</output>
                <button aria-label="Increase quantity" onClick={() => setQty(Math.min(p.stock, qty + 1))}>+</button>
              </div>
            </div>
            <span className={p.stock <= 10 ? "badge badge-low" : "badge badge-ok"} style={{ marginTop: 28 }}>{p.stock <= 10 ? `Only ${p.stock} left` : "In stock"}</span>
          </div>

          <div className="box" style={{ marginBottom: 20, display: "grid", gap: 12 }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <Icon name="truck" />
              <label htmlFor="district" style={{ fontWeight: 600 }}>Deliver to</label>
              <select id="district" className="select" style={{ flex: 1, minHeight: 44 }} value={district} onChange={(e) => setDistrict(e.target.value)}>
                {districts.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            <p key={district} style={{ animation: "fadeUp 250ms var(--ease)" }}>
              Arrives <b className="green">{deliveryDays(district)}</b> · {p.free || p.price * qty >= 5000 ? <b className="green">Free delivery</b> : <>Delivery <b className="num">Rs. 350</b></>}
              {p.cod && <> · <b>Cash on delivery</b> available</>}
            </p>
            <p className="muted" style={{ fontSize: 14 }}><Icon name="ret" size={16} /> 7-day easy returns · <Icon name="shield" size={16} /> {p.mall ? "100% genuine, or double your money back" : "Buyer protection on every order"}</p>
          </div>

          <div ref={buyRef} style={{ display: "flex", gap: 12 }}>
            <button className="btn btn-outline lg" style={{ flex: 1 }} onClick={add}><Icon name="cart" size={20} /> <Roll>Add to cart</Roll></button>
            <button className="btn btn-primary lg" style={{ flex: 1 }} onClick={buy}><Roll>Buy now</Roll></button>
          </div>

          <div className="seller-card" style={{ marginTop: 20 }}>
            <span className="lg" style={{ background: s.color, color: s.color === "#FFB703" ? "#14213D" : "#fff" }}>{s.initials}</span>
            <div style={{ flex: 1 }}>
              <strong>{s.name}</strong> <span className="badge badge-ok"><Icon name="shield" size={12} /> Verified</span>
              <p className="muted" style={{ fontSize: 14 }}>{s.rating}★ · {s.positive}% positive · ships on time {s.ship}%</p>
            </div>
            <Link href={`/shop/${s.id}`} className="btn btn-outline sm">Visit shop</Link>
          </div>
        </div>
      </div>

      <section id="tabs" style={{ marginTop: 64 }}>
        <div className="tabs" role="tablist" aria-label="Product information" style={{ position: "relative" }}>
          {tabs.map((t, i) => (
            <button key={t} ref={(el) => { tabRefs.current[i] = el; }} role="tab" aria-selected={tab === i} aria-controls={`tp-${i}`} id={`tb-${i}`} onClick={() => setTab(i)}>{t}</button>
          ))}
          <span className="ink" style={{ left: ink.left, width: ink.width }} />
        </div>
        <div className="tabpanel" role="tabpanel" id={`tp-${tab}`} aria-labelledby={`tb-${tab}`} key={tab}>
          {tab === 0 && (
            <div style={{ maxWidth: 760, display: "grid", gap: 14 }}>
              <p>The {p.title} from {p.brand}, sold and shipped by {s.name} in {s.city}. Packed in our hub with a tamper-proof Pola seal and delivered to all 25 districts.</p>
              <ul style={{ display: "grid", gap: 6, paddingLeft: 20 }}>
                <li>Brand-new and sealed, with the original box and accessories</li>
                <li>{p.mall ? "Official local warranty, honoured islandwide" : "7-day return if it isn’t as described"}</li>
                <li>Eligible for Koko and Mintpay instalments</li>
              </ul>
            </div>
          )}
          {tab === 1 && (
            <table className="specs" style={{ maxWidth: 760 }}>
              <tbody>
                {[["Brand", p.brand], ["Category", cat.name], ["Seller", s.name], ["Ships from", s.city], ["Warranty", p.mall ? "1 year local warranty" : "7-day return"], ["SKU", `PL-${p.id.toUpperCase()}-${s.code.slice(-4)}`]].map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
              </tbody>
            </table>
          )}
          {tab === 2 && (
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 320px) 1fr", gap: 40 }} className="rev-grid">
              <div>
                <div style={{ font: "800 64px/1 var(--f-head)" }} className="num">{p.rating}</div>
                <Stars value={p.rating} size={22} />
                <p className="muted" style={{ margin: "6px 0 16px" }}>{p.reviews.toLocaleString()} ratings</p>
                <div className="rbars">
                  {dist.map((d, i) => <div key={i} className="rbar"><span>{5 - i} ★</span><span className="b"><i style={{ width: `${d}%` }} /></span><span className="muted num">{d}%</span></div>)}
                </div>
              </div>
              <div style={{ display: "grid", gap: 16 }}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {["All", "With photos (86)", "5 ★", "4 ★", "Verified"].map((c, i) => <button key={c} className={`chip ${i === 0 ? "on" : ""}`}>{c}</button>)}
                </div>
                {[
                  { n: "Kasun D.", c: "Colombo", t: "Exactly as shown. Arrived the next day and the rider let me check before paying.", ph: [p.img, p.img2], a: avatars[1] },
                  { n: "Fathima R.", c: "Batticaloa", t: "Great value for the price. Packing was very secure, no damage at all.", ph: [p.img2], a: avatars[2] },
                  { n: "Tharushi M.", c: "Kurunegala", t: "Second time buying from this seller. Fast replies on chat too.", ph: [], a: avatars[0] },
                ].map((r) => (
                  <article key={r.n} className="review">
                    <div className="who"><Img id={r.a} w={100} alt="" style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover" }} /><div><strong>{r.n}</strong><div className="muted" style={{ fontSize: 14 }}>{r.c} · Verified purchase</div></div><span style={{ marginLeft: "auto" }}><Stars value={5} /></span></div>
                    <p>{r.t}</p>
                    {r.ph.length > 0 && <div style={{ display: "flex", gap: 8 }}>{r.ph.map((ph, i) => <span key={i} style={{ position: "relative", width: 88, height: 88, borderRadius: 12, overflow: "hidden", background: "var(--ice)" }}><Img id={ph} w={200} alt="Customer photo" /></span>)}</div>}
                  </article>
                ))}
              </div>
            </div>
          )}
          {tab === 3 && (
            <div style={{ maxWidth: 760, display: "grid", gap: 16 }}>
              {[["Is this the official local version?", `Yes. ${s.name} is a verified seller and this unit comes with the local warranty card.`], ["Can I pay cash on delivery in Jaffna?", "Yes, cash on delivery works in all 25 districts."], ["Do you deliver on Sundays?", "Colombo deliveries run 7 days. Outstation deliveries run Monday to Saturday."]].map(([q, a]) => (
                <div key={q} className="box"><p style={{ fontWeight: 700 }}>Q: {q}</p><p className="muted" style={{ marginTop: 6 }}>A: {a}</p></div>
              ))}
              <form onSubmit={(e) => { e.preventDefault(); toast("Question sent to the seller"); (e.target as HTMLFormElement).reset(); }} style={{ display: "flex", gap: 8 }}>
                <label htmlFor="qa" className="sr-only">Ask a question</label>
                <input id="qa" className="input" placeholder="Ask the seller a question" required />
                <button className="btn btn-navy">Ask</button>
              </form>
            </div>
          )}
        </div>
      </section>

      <section className="section feed">
        <SectionHead over="YOU MAY ALSO LIKE" l1="More like this." l2="Picked from the same aisle." size="sm" />
        <Reveal className="rail">{like.map((x, i) => <div key={x.id} className="rv" style={{ ["--i" as any]: i % 6 }}><ProductCard p={x} /></div>)}</Reveal>
      </section>

      {sticky && (
        <div className="sticky-buy m-only" style={{ display: "flex" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="price num" style={{ fontSize: 20 }}>{formatLKR(p.price * qty)}</div>
            {p.old && <span className="old num" style={{ fontSize: 13 }}>{formatLKR(p.old * qty)}</span>}
          </div>
          <button className="btn btn-outline sm" onClick={add} aria-label="Add to cart"><Icon name="cart" size={18} /></button>
          <button className="btn btn-primary sm" onClick={buy}>Buy now</button>
        </div>
      )}
      <style>{`@media (max-width: 767px){.rev-grid{grid-template-columns:1fr !important}}`}</style>
    </div>
  );
}
