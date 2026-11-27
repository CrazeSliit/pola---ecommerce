"use client";
import React from "react";
import { useStore } from "@/lib/store";
import { formatLKR } from "@/lib/data";
import { RollNum } from "./ui";

export const FREE_AT = 5000;
export const VOUCHERS: Record<string, { label: string; calc: (sub: number) => number; ship?: boolean }> = {
  POLA500: { label: "Rs. 500 off over Rs. 5,000", calc: (s) => (s >= 5000 ? 500 : 0) },
  FREESHIP: { label: "Free shipping", calc: () => 0, ship: true },
  BANK10: { label: "Bank card 10% off", calc: (s) => Math.min(2500, Math.round(s * 0.1)) },
};
export const collectedToCode: Record<string, string> = { v500: "POLA500", vship: "FREESHIP", vbank: "BANK10" };

export function useTotals(code: string | null, shipFee: number) {
  const { subtotal, cart } = useStore();
  const v = code ? VOUCHERS[code] : null;
  const discount = v ? v.calc(subtotal) : 0;
  const ship = v?.ship || subtotal >= FREE_AT ? 0 : subtotal === 0 ? 0 : shipFee;
  const total = Math.max(0, subtotal - discount + ship);
  const count = cart.filter((i) => i.selected).reduce((s, i) => s + i.qty, 0);
  return { subtotal, discount, ship, total, count, v };
}

export function SummaryRows({ code, shipFee }: { code: string | null; shipFee: number }) {
  const t = useTotals(code, shipFee);
  return (
    <div>
      <div className="sum-row"><span>Subtotal ({t.count} items)</span><RollNum value={t.subtotal} /></div>
      <div className="sum-row"><span>Delivery</span>{t.ship === 0 ? <b className="green roller" key="free">Free</b> : <RollNum value={t.ship} />}</div>
      {t.discount > 0 && <div className="sum-row"><span>Voucher</span><span className="green roller num" key={t.discount}>− {formatLKR(t.discount)}</span></div>}
      <div className="sum-row total"><span>Total</span><span className="coral"><RollNum value={t.total} /></span></div>
      <p className="muted" style={{ fontSize: 13, textAlign: "right" }}>or {formatLKR(Math.ceil(t.total / 3))} × 3 with Koko</p>
    </div>
  );
}
