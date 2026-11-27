"use client";
import React, { useRef, useState } from "react";

/* A card hanging from a lanyard: sways, flips (hover/tap/keyboard), and can be dragged to swing */
export function HangingCard({ front, back, className = "", label }: { front: React.ReactNode; back: React.ReactNode; className?: string; label: string }) {
  const el = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [mode, setMode] = useState<"" | "dragging" | "settling">("");
  const drag = useRef<{ x: number; y: number; moved: boolean; type: string } | null>(null);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    drag.current = { x: e.clientX, y: e.clientY, moved: false, type: e.pointerType };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || !el.current || reduced) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) < 6) return;
    d.moved = true;
    setMode("dragging");
    const r = el.current.getBoundingClientRect();
    const pivotY = r.top;
    const ang = Math.max(-32, Math.min(32, (Math.atan2(dx, Math.max(120, e.clientY - pivotY)) * 180) / Math.PI));
    el.current.style.transform = `rotate(${ang}deg)`;
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (d.moved && el.current) {
      setMode("settling");
      requestAnimationFrame(() => { if (el.current) el.current.style.transform = "rotate(0deg)"; });
      setTimeout(() => { if (el.current) el.current.style.transform = ""; setMode(""); }, 900);
    } else if (d.type !== "mouse") {
      setFlipped((f) => !f);
    }
  };

  return (
    <div
      ref={el} className={`hang ${className} ${mode}`}
      onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
      onPointerEnter={(e) => e.pointerType === "mouse" && !drag.current && setFlipped(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setFlipped(false)}
    >
      <div className="lanyard" aria-hidden />
      <div className="clip" aria-hidden />
      <div className={`flipper ${flipped ? "flipped" : ""}`} aria-label={label} role="group">
        <div className="flipper-inner">
          <div className="face front" aria-hidden={flipped}>{front}</div>
          <div className="face back" aria-hidden={!flipped}>{back}</div>
        </div>
      </div>
      <button className="btn btn-ghost sm" style={{ marginTop: 14 }} aria-pressed={flipped} onClick={() => setFlipped((f) => !f)}>
        ↻ Turn over
      </button>
    </div>
  );
}
