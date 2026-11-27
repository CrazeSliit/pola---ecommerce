"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories } from "@/lib/data";
import { useStore } from "@/lib/store";
import { t, type Lang } from "@/lib/i18n";
import { Icon } from "./Icons";
import { Img, Roll } from "./ui";
import { SearchBar } from "./SearchBar";

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link href="/" className="logo" aria-label="Pola home" style={light ? { color: "#fff" } : undefined}>
      pola<span className="dot" aria-hidden />
    </Link>
  );
}

export function LangSwitch() {
  const { lang, setLang } = useStore();
  const opts: [Lang, string, string][] = [["en", "EN", "English"], ["si", "සිං", "සිංහල"], ["ta", "தமி", "தமிழ்"]];
  return (
    <div className="lang-switch" role="group" aria-label="Language">
      {opts.map(([k, l, full]) => (
        <button key={k} aria-pressed={lang === k} onClick={() => setLang(k)} lang={k} aria-label={full}>{l}</button>
      ))}
    </div>
  );
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useStore();
  const dark = theme === "dark";
  return (
    <button className="icon-btn" onClick={toggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} aria-pressed={dark}>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
        <mask id="moon-m">
          <rect width="24" height="24" fill="#fff" />
          <circle cx={dark ? 17 : 30} cy={dark ? 7 : 0} r="7" fill="#000" style={{ transition: "all 400ms cubic-bezier(.22,1,.36,1)" }} />
        </mask>
        <circle cx="12" cy="12" r={dark ? 8 : 4.5} fill={dark ? "currentColor" : "none"} mask="url(#moon-m)" style={{ transition: "r 400ms cubic-bezier(.22,1,.36,1)" }} />
        <g style={{ opacity: dark ? 0 : 1, transform: dark ? "rotate(-45deg) scale(.6)" : "none", transformOrigin: "12px 12px", transition: "all 400ms cubic-bezier(.22,1,.36,1)" }}>
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </g>
      </svg>
      <span className="d-only">{dark ? "Dark" : "Light"}</span>
    </button>
  );
}

export function UtilityBar() {
  const { lang } = useStore();
  return (
    <div className="utility">
      <div className="container">
        <div className="u-left">
          <span>{t("freeDelivery", lang)}</span>
          <span className="dot" aria-hidden />
          <span>{t("cod", lang)}</span>
        </div>
        <div className="u-right">
          <Link href="/seller"><Roll>{t("sell", lang)}</Roll></Link>
          <Link href="/account"><Roll>{t("help", lang)}</Roll></Link>
          <Link href="/track"><Roll>{t("track", lang)}</Roll></Link>
          <LangSwitch />
        </div>
      </div>
    </div>
  );
}

function MegaMenu({ onClose }: { onClose: () => void }) {
  const [cur, setCur] = useState(0);
  const c = categories[cur];
  return (
    <div className="mega" onMouseLeave={onClose}>
      <div className="container">
        <div className="mega-inner">
          <nav className="mega-cats" aria-label="All categories">
            {categories.map((x, i) => (
              <button key={x.slug} aria-current={i === cur} onMouseEnter={() => setCur(i)} onFocus={() => setCur(i)} onClick={() => setCur(i)}>
                <Icon name={x.icon} size={20} /> {x.name}
                <span style={{ marginLeft: "auto", display: "inline-flex" }}><Icon name="chevR" size={16} /></span>
              </button>
            ))}
          </nav>
          <div>
            <div style={{ padding: "28px 28px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ fontSize: 28, fontWeight: 800 }}>{c.name}</h3>
              <Link href={`/category/${c.slug}`} className="link-arrow" onClick={onClose}>See all <Icon name="arrow" size={18} className="arrow" /></Link>
            </div>
            <div className="mega-subs" key={c.slug}>
              {c.subs.map((s) => <Link key={s} href={`/category/${c.slug}`} onClick={onClose}>{s}</Link>)}
              <Link href={`/category/${c.slug}`} onClick={onClose}>Official stores</Link>
              <Link href="/search?q=deals" onClick={onClose}>Today's deals</Link>
            </div>
          </div>
          <Link href={`/category/${c.slug}`} className="mega-promo" onClick={onClose}>
            <Img id={c.img} w={600} alt="" />
            <span className="badge badge-deal" style={{ alignSelf: "flex-start" }}>Up to 40% off</span>
            <strong style={{ fontSize: 22, fontFamily: "var(--f-head)", marginTop: 10 }}>{c.name} week</strong>
            <span>Shop the picks →</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const { lang, cartCount, bump, setMiniOpen, wish } = useStore();
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [hide, setHide] = useState(false);
  const [mega, setMega] = useState(false);
  const last = useRef(0);
  const home = path === "/";

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      const mobile = window.innerWidth < 1024;
      if (mobile && y > 140) setHide(y > last.current + 4 ? true : y < last.current - 4 ? false : hide);
      else setHide(false);
      last.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hide]);

  useEffect(() => setMega(false), [path]);

  return (
    <header className={`header ${solid || !home || mega ? "solid" : ""} ${hide && !mega ? "hide" : ""}`}>
      <div className="container">
        <Logo />
        <button className="cat-btn d-only" aria-expanded={mega} aria-haspopup="true" onClick={() => setMega((m) => !m)} onMouseEnter={() => setMega(true)}>
          <Icon name="menu" size={20} /> <Roll>{t("categories", lang)}</Roll> <Icon name="chevDown" size={16} />
        </button>
        <SearchBar />
        <div className="header-actions">
          <ThemeToggle />
          <Link href="/account?tab=wishlist" className="icon-btn d-only" aria-label={`Wishlist, ${wish.length} items`}>
            <Icon name="heart" /> <span>{t("wishlist", lang)}</span>
          </Link>
          <Link href="/account" className="icon-btn d-only"><Icon name="user" /> <span>{t("account", lang)}</span></Link>
          <button className="icon-btn" data-cart-target onClick={() => setMiniOpen(true)} aria-label={`Cart, ${cartCount} items`}>
            <Icon name="cart" />
            <span className="d-only">{t("cart", lang)}</span>
            {cartCount > 0 && (
              <span className={`cart-badge ${bump ? "bump" : ""}`} key={bump}>
                <span className="roll-num">{cartCount}</span>
              </span>
            )}
          </button>
        </div>
      </div>
      {mega && <MegaMenu onClose={() => setMega(false)} />}
    </header>
  );
}

export function TabBar() {
  const { lang, cartCount } = useStore();
  const path = usePathname();
  if (path?.startsWith("/seller")) return null;
  const items = [
    ["/", "home", t("home", lang)],
    ["/category/mobiles", "grid", t("categories", lang)],
    ["/search?q=deals", "tag", t("deals", lang)],
    ["/cart", "cart", t("cart", lang)],
    ["/account", "user", t("account", lang)],
  ];
  return (
    <nav className="tabbar m-only" aria-label="Main">
      {items.map(([href, ic, label]) => {
        const on = href === "/" ? path === "/" : path.startsWith(href.split("?")[0]) && href !== "/search?q=deals";
        return (
          <Link key={href} href={href} aria-current={on ? "page" : undefined} {...(ic === "cart" ? { "data-cart-target": true } : {})}>
            <Icon name={ic} />
            {label}
            {ic === "cart" && cartCount > 0 && <span className="cart-badge" style={{ right: "calc(50% - 22px)", top: 4 }}>{cartCount}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
