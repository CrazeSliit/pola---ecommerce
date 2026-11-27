"use client";
import React, { useEffect, useRef, useState } from "react";

/* ---- isometric helpers (30°) ---- */
const OX = 300, OY = 170;
const P = (x: number, y: number, z: number): [number, number] => [(x - y) * 0.866 + OX, (x + y) * 0.5 - z + OY];
const pts = (a: [number, number, number][]) => a.map((p) => P(...p).map((n) => n.toFixed(1)).join(",")).join(" ");
const S = "var(--iso-stroke)";
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

type BoxProps = { x: number; y: number; z?: number; w: number; d: number; h: number; top: string; left: string; right: string; sw?: number };
function Box({ x, y, z = 0, w, d, h, top, left, right, sw = 1.2 }: BoxProps) {
  return (
    <g strokeWidth={sw} stroke={S} strokeLinejoin="round">
      <polygon points={pts([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]])} style={{ fill: left }} />
      <polygon points={pts([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]])} style={{ fill: right }} />
      <polygon points={pts([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} style={{ fill: top }} />
    </g>
  );
}
/* text/decals on the +y face (reads left→right along x) */
const faceY = (x: number, y: number, z: number) => { const [a, b] = P(x, y, z); return `matrix(0.866 0.5 0 1 ${a} ${b})`; };
/* decals on the +x face (reads left→right along -y) */
const faceX = (x: number, y: number, z: number) => { const [a, b] = P(x, y, z); return `matrix(0.866 -0.5 0 1 ${a} ${b})`; };
/* decals on the top face */
const faceTop = (x: number, y: number, z: number) => { const [a, b] = P(x, y, z); return `matrix(0.866 0.5 -0.866 0.5 ${a} ${b})`; };

function Lamp({ x, y, lit }: { x: number; y: number; lit: boolean }) {
  const [bx, by] = P(x, y, 0), [tx, ty] = P(x, y, 46);
  return (
    <g>
      <ellipse cx={bx} cy={by + 2} rx="34" ry="16" fill="url(#pool)" className="iso-night" />
      <line x1={bx} y1={by} x2={tx} y2={ty} stroke={S} strokeWidth="2.4" strokeLinecap="round" />
      <path d={`M${tx} ${ty} q 8 -6 14 0`} fill="none" stroke={S} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx={tx + 14} cy={ty + 3} r="4.2" style={{ fill: lit ? "var(--iso-lamp)" : "#ECE7E1" }} stroke={S} strokeWidth="1.2" className={lit ? "iso-light" : ""} />
    </g>
  );
}

function Palm({ x, y }: { x: number; y: number }) {
  const [bx, by] = P(x, y, 0), [tx, ty] = P(x, y, 58);
  return (
    <g stroke={S} strokeWidth="1.4" strokeLinecap="round">
      <path d={`M${bx} ${by} Q ${bx + 8} ${(by + ty) / 2} ${tx + 4} ${ty}`} fill="none" strokeWidth="3.5" style={{ stroke: "var(--iso-trunk)" }} />
      {[-150, -110, -60, -20, 20].map((a, i) => {
        const r = 22, rad = (a * Math.PI) / 180;
        return <path key={i} d={`M${tx + 4} ${ty} q ${Math.cos(rad) * r * 0.6} ${Math.sin(rad) * r * 0.6 - 6} ${Math.cos(rad) * r} ${Math.sin(rad) * r + 6}`} fill="none" strokeWidth="3" style={{ stroke: "var(--iso-palm)" }} />;
      })}
    </g>
  );
}

function Windows({ x0, x1, y, z0, z1, cols, rows, lit }: { x0: number; x1: number; y: number; z0: number; z1: number; cols: number; rows: number; lit: number[] }) {
  const out: React.ReactNode[] = [];
  const cw = (x1 - x0) / cols, rh = (z1 - z0) / rows;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const xa = x0 + c * cw + cw * 0.22, xb = xa + cw * 0.56, za = z0 + r * rh + rh * 0.25, zb = za + rh * 0.5;
      const on = lit.includes((r * cols + c) % 7);
      out.push(<polygon key={`${r}-${c}`} points={pts([[xa, y, za], [xb, y, za], [xb, y, zb], [xa, y, zb]])} style={{ fill: on ? "var(--iso-win-lit)" : "var(--iso-win)" }} stroke={S} strokeWidth=".8" />);
    }
  return <g>{out}</g>;
}
function WindowsX({ y0, y1, x, z0, z1, cols, rows, lit }: { y0: number; y1: number; x: number; z0: number; z1: number; cols: number; rows: number; lit: number[] }) {
  const out: React.ReactNode[] = [];
  const cw = (y1 - y0) / cols, rh = (z1 - z0) / rows;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const ya = y0 + c * cw + cw * 0.22, yb = ya + cw * 0.56, za = z0 + r * rh + rh * 0.25, zb = za + rh * 0.5;
      const on = lit.includes((r * cols + c + 3) % 6);
      out.push(<polygon key={`${r}-${c}`} points={pts([[x, ya, za], [x, yb, za], [x, yb, zb], [x, ya, zb]])} style={{ fill: on ? "var(--iso-win-lit)" : "var(--iso-win)" }} stroke={S} strokeWidth=".8" />);
    }
  return <g>{out}</g>;
}

function Tuk3D({ tx, cargo }: { tx: number; cargo: boolean }) {
  const y = 121, d = 18;
  const [fx, fy] = P(tx + 34, y + d / 2, 12);
  const wheel = (wx: number, wy: number) => { const [a, b] = P(wx, wy, 4); return <ellipse cx={a} cy={b} rx="5.5" ry="6" style={{ fill: "var(--iso-stroke)" }} />; };
  return (
    <g>
      {/* headlight beam (night) */}
      <polygon className="iso-night" points={`${fx},${fy} ${P(tx + 92, y - 6, 0).join(",")} ${P(tx + 92, y + d + 6, 0).join(",")}`} fill="url(#beam)" />
      {wheel(tx + 6, y + d)}{wheel(tx + 28, y + d)}
      <Box x={tx} y={y} z={4} w={34} d={d} h={18} top="#FF5A36" left="#FF5A36" right="#E14A28" />
      <Box x={tx + 4} y={y + 2} z={22} w={20} d={d - 4} h={3} top="#FFB703" left="#E0A000" right="#C98F00" sw={1} />
      {/* posts + roof */}
      {[[tx + 2, y], [tx + 2, y + d], [tx + 26, y], [tx + 26, y + d]].map(([a, b], i) => { const [x1, y1] = P(a, b, 22), [x2, y2] = P(a, b, 38); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={S} strokeWidth="1.6" />; })}
      <Box x={tx} y={y - 1} z={38} w={30} d={d + 2} h={4} top="#14213D" left="#14213D" right="#0B1428" sw={1} />
      <polygon points={pts([[tx + 26, y + 2, 24], [tx + 34, y + 2, 22], [tx + 34, y + d - 2, 22], [tx + 26, y + d - 2, 24]])} fill="#BFD3EA" stroke={S} strokeWidth="1" />
      <text transform={faceY(tx + 9, y + d, 16)} fontSize="7.5" fontWeight="800" fill="#14213D" fontFamily="Arial">pola</text>
      <circle cx={fx} cy={fy} r="2.6" fill="#FFE8A3" stroke={S} strokeWidth=".8" />
      {cargo && <Box x={tx + 7} y={y + 4} z={25} w={13} d={10} h={10} top="#E9C48A" left="#D7AC6B" right="#C69A58" sw={1} />}
    </g>
  );
}

export function IsoScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setP(0); return; }
    const mobile = window.matchMedia("(max-width: 1023px)").matches;
    let raf = 0;
    if (mobile) {
      // plays once on load
      const t0 = performance.now() + 1400;
      const tick = (t: number) => { const k = clamp((t - t0) / 5200); setP(k); if (k < 1) raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = wrap.current;
        if (!el) return;
        const h = el.getBoundingClientRect().height;
        setP(clamp(window.scrollY / (h * 0.85)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  /* timeline */
  const shutter = ease(seg(p, 0, 0.2));             // 0 closed → 1 open
  const belt = ease(seg(p, 0.16, 0.38));            // parcel along conveyor
  const drive = ease(seg(p, 0.42, 0.86));           // tuk drive
  const tx = 206 + drive * 112;
  const loaded = belt >= 1;
  const status = p < 0.38 ? 0 : p < 0.88 ? 1 : 2;
  const labels = ["Packed", "Out for delivery", "Delivered ✓"];

  // parcel on conveyor: from (184,114,26) to (213,125,26)
  const px = 176 + belt * 37, py = 112 + belt * 13, pz = 24 - belt * 2;

  const shutTop = 56, shutBottom = shutter * 52;

  return (
    <div className="iso-wrap" ref={wrap}>
      <style>{`
        .iso-wrap{--iso-stroke:#14213D;--iso-g-top:#F2EDE5;--iso-g-l:#E3DCD1;--iso-g-r:#D8D0C4;--iso-wall-l:#FFFFFF;--iso-wall-r:#ECE7E1;--iso-road:#DCD5CB;--iso-win:#C9DBF0;--iso-win-lit:#C9DBF0;--iso-lamp:#FFE8A3;--iso-trunk:#9A6B3F;--iso-palm:#2A9D8F;--iso-tea:#2A9D8F;--iso-tea2:#4FB7A9;--iso-open:#2B3A5C;--iso-sky:transparent}
        [data-theme="dark"] .iso-wrap{--iso-stroke:#060A14;--iso-g-top:#1A2440;--iso-g-l:#141C33;--iso-g-r:#10172B;--iso-wall-l:#2A3658;--iso-wall-r:#222D4C;--iso-road:#2C3758;--iso-win:#33416A;--iso-win-lit:#FFC53D;--iso-lamp:#FFD66B;--iso-trunk:#6B4A2C;--iso-palm:#1F7A6F;--iso-tea:#1F6E64;--iso-tea2:#2A8A7E;--iso-open:#FFC53D}
        .iso-tape{stroke-dasharray:22;stroke-dashoffset:22;animation:tape 2.4s cubic-bezier(.22,1,.36,1) infinite}
        @keyframes tape{0%{stroke-dashoffset:22}45%,80%{stroke-dashoffset:0}100%{stroke-dashoffset:-22}}
        .iso-sign{filter:drop-shadow(0 0 0 transparent)}
        [data-theme="dark"] .iso-sign{filter:drop-shadow(0 0 8px rgba(255,111,79,.75))}
        @media (prefers-reduced-motion: reduce){.iso-tape{animation:none;stroke-dashoffset:0}}
      `}</style>
      <svg viewBox="40 40 600 470" role="img" aria-label="Isometric illustration: the Pola fulfilment hub packs a parcel, loads it into a delivery tuk-tuk and drives it to a home">
        <defs>
          <radialGradient id="pool"><stop offset="0" stopColor="#FFD66B" stopOpacity=".55" /><stop offset="1" stopColor="#FFD66B" stopOpacity="0" /></radialGradient>
          <linearGradient id="beam" x1="0" x2="1"><stop offset="0" stopColor="#FFE8A3" stopOpacity=".7" /><stop offset="1" stopColor="#FFE8A3" stopOpacity="0" /></linearGradient>
          <radialGradient id="glow"><stop offset="0" stopColor="#FFC53D" stopOpacity=".5" /><stop offset="1" stopColor="#FFC53D" stopOpacity="0" /></radialGradient>
        </defs>

        {/* night sky dots */}
        <g className="iso-night" fill="#F4F1EC">
          {[[90, 70], [150, 120], [520, 60], [600, 110], [470, 140], [210, 60], [380, 80]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 2 ? 1.2 : 1.8} opacity=".7" />)}
        </g>

        {/* 0 ground */}
        <g className="rise" style={{ ["--i" as any]: 0 }}>
          <Box x={-10} y={-10} w={440} d={300} h={10} z={-10} top="var(--iso-g-top)" left="var(--iso-g-l)" right="var(--iso-g-r)" />
        </g>

        {/* 1 road */}
        <g className="rise" style={{ ["--i" as any]: 1 }}>
          <polygon points={pts([[196, 114, 0], [430, 114, 0], [430, 146, 0], [196, 146, 0]])} style={{ fill: "var(--iso-road)" }} stroke={S} strokeWidth="1" />
          {Array.from({ length: 9 }).map((_, i) => <polygon key={i} points={pts([[206 + i * 25, 129, 0.2], [218 + i * 25, 129, 0.2], [218 + i * 25, 131, 0.2], [206 + i * 25, 131, 0.2]])} fill="#FFFFFF" opacity=".85" />)}
          {/* footpath to houses */}
          <polygon points={pts([[318, 146, 0], [330, 146, 0], [330, 160, 0], [318, 160, 0]])} style={{ fill: "var(--iso-road)" }} stroke={S} strokeWidth=".8" />
        </g>

        {/* 2 tea terraces (behind) */}
        <g className="rise" style={{ ["--i" as any]: 2 }}>
          {[0, 1, 2].map((i) => <Box key={i} x={355 + i * 6} y={-6 + i * 0} w={70 - i * 6} d={34 - i * 10} z={i * 9} h={9} top={i % 2 ? "var(--iso-tea2)" : "var(--iso-tea)"} left="var(--iso-tea)" right="#1E7A6F" sw={1} />)}
          {Array.from({ length: 6 }).map((_, i) => { const [a, b] = P(362 + i * 10, 2, 27); return <circle key={i} cx={a} cy={b} r="3" fill="#7CCBBE" stroke={S} strokeWidth=".8" />; })}
        </g>

        {/* 4 Colombo apartment block */}
        <g className="rise" style={{ ["--i" as any]: 4 }}>
          <Box x={290} y={38} w={46} d={46} h={128} top="#14213D" left="var(--iso-wall-l)" right="var(--iso-wall-r)" />
          <Windows x0={292} x1={334} y={84} z0={8} z1={120} cols={3} rows={7} lit={[1, 4, 6]} />
          <WindowsX y0={40} y1={82} x={336} z0={8} z1={120} cols={3} rows={7} lit={[0, 2, 5]} />
          <Box x={300} y={48} z={128} w={14} d={14} h={10} top="#ECE7E1" left="#FFFFFF" right="#D8D0C4" sw={1} />
        </g>

        {/* 3 hill-country house */}
        <g className="rise" style={{ ["--i" as any]: 3 }}>
          <Box x={372} y={42} w={40} d={36} h={30} top="var(--iso-wall-l)" left="var(--iso-wall-l)" right="var(--iso-wall-r)" />
          <polygon points={pts([[368, 40, 30], [416, 40, 30], [416, 60, 48], [368, 60, 48]])} fill="#C8553D" stroke={S} strokeWidth="1.2" />
          <polygon points={pts([[368, 60, 48], [416, 60, 48], [416, 80, 30], [368, 80, 30]])} fill="#E06A4E" stroke={S} strokeWidth="1.2" />
          <polygon points={pts([[416, 40, 30], [416, 80, 30], [416, 60, 48]])} style={{ fill: "var(--iso-wall-r)" }} stroke={S} strokeWidth="1.2" />
          <Windows x0={378} x1={408} y={78} z0={4} z1={24} cols={2} rows={1} lit={[0, 1]} />
        </g>

        {/* 5 hub building */}
        <g className="rise" style={{ ["--i" as any]: 5 }}>
          <Box x={30} y={30} w={160} d={110} h={92} top="#14213D" left="var(--iso-wall-l)" right="var(--iso-wall-r)" />
          {/* Ice-blue traditional band (lotus/diamond) on +y wall */}
          <g>
            {Array.from({ length: 15 }).map((_, i) => {
              const x = 38 + i * 10;
              return <polygon key={i} points={pts([[x, 140, 30], [x + 5, 140, 35], [x + 10, 140, 30], [x + 5, 140, 25]])} fill="#E8F1FB" stroke="#9EB9DA" strokeWidth=".8" />;
            })}
            <polyline points={pts([[34, 140, 22], [186, 140, 22]])} stroke="#9EB9DA" strokeWidth="1.2" fill="none" />
            <polyline points={pts([[34, 140, 38], [186, 140, 38]])} stroke="#9EB9DA" strokeWidth="1.2" fill="none" />
          </g>
          {/* roof slab */}
          <Box x={24} y={24} z={92} w={172} d={122} h={8} top="#1D2E52" left="#14213D" right="#0B1428" />
          {/* lit sign board on roof edge */}
          <g className="iso-sign">
            <Box x={70} y={136} z={100} w={80} d={4} h={26} top="#0B1428" left="#14213D" right="#0B1428" />
            <g transform={faceY(70, 140, 126)}>
              <text x="14" y="19" fontSize="18" fontWeight="800" fontFamily="'Plus Jakarta Sans',Arial" fill="#FFFFFF" letterSpacing="-.5">pola</text>
              <circle cx="61" cy="15.5" r="3.4" fill="#FF5A36" className="iso-light" />
            </g>
          </g>
          {/* awning */}
          <polygon points={pts([[38, 140, 64], [182, 140, 64], [182, 166, 54], [38, 166, 54]])} fill="#FF5A36" stroke={S} strokeWidth="1.2" />
          {Array.from({ length: 6 }).map((_, i) => <polygon key={i} points={pts([[38 + i * 24 + 12, 140, 64], [38 + i * 24 + 24, 140, 64], [38 + i * 24 + 24, 166, 54], [38 + i * 24 + 12, 166, 54]])} fill="#FFFFFF" opacity=".9" />)}
          <polygon points={pts([[38, 166, 54], [182, 166, 54], [182, 166, 50], [38, 166, 50]])} fill="#E14A28" stroke={S} strokeWidth="1" />
          {/* +x face: loading bay opening + shutter */}
          <polygon points={pts([[190, 96, 0], [190, 134, 0], [190, 134, shutTop], [190, 96, shutTop]])} style={{ fill: "var(--iso-open)" }} stroke={S} strokeWidth="1.2" />
          {shutter < 1 && (
            <g>
              <polygon points={pts([[190, 96, shutBottom], [190, 134, shutBottom], [190, 134, shutTop], [190, 96, shutTop]])} fill="#C9D1DD" stroke={S} strokeWidth="1.2" />
              {Array.from({ length: 8 }).map((_, i) => { const z = shutBottom + ((shutTop - shutBottom) * (i + 1)) / 9; return <polyline key={i} points={pts([[190, 96, z], [190, 134, z]])} stroke="#9AA3B5" strokeWidth=".9" />; })}
            </g>
          )}
          <Box x={190} y={93} z={56} w={3} d={44} h={6} top="#0B1428" left="#14213D" right="#14213D" sw={1} />
          <text transform={faceX(190.5, 90, 76)} fontSize="9" fontWeight="800" fill="#14213D" fontFamily="Arial" opacity=".8">BAY 02</text>
        </g>

        {/* 6 packing yard: shelves + counter under awning */}
        <g className="rise" style={{ ["--i" as any]: 6 }}>
          {/* shelf rack */}
          {[0, 1, 2].map((r) => <Box key={r} x={44} y={146} z={r * 16} w={62} d={12} h={2.5} top="#9AA3B5" left="#6B7280" right="#6B7280" sw={.8} />)}
          {[[44, 158], [106, 158]].map(([a, b], i) => { const [x1, y1] = P(a, b, 0), [x2, y2] = P(a, b, 44); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={S} strokeWidth="1.6" />; })}
          {[[48, 2.5, "PL-01"], [76, 2.5, "PL-02"], [50, 18.5, "PL-03"], [78, 18.5, "PL-04"], [60, 34.5, "PL-05"]].map(([x, z, l], i) => (
            <g key={i}>
              <Box x={x as number} y={148} z={z as number} w={22} d={10} h={12} top="#E9C48A" left="#D7AC6B" right="#C69A58" sw={.9} />
              <g transform={faceY(x as number, 158, (z as number) + 9)}><rect x="3" y="0" width="16" height="6" fill="#FFFFFF" /><text x="4" y="5" fontSize="4.6" fontWeight="800" fill="#14213D" fontFamily="Arial">{l as string}</text></g>
            </g>
          ))}
          {/* packing counter */}
          <Box x={120} y={148} w={56} d={18} h={22} top="#FFFFFF" left="#2A9D8F" right="#1E7A6F" />
          <Box x={136} y={151} z={22} w={22} d={12} h={11} top="#E9C48A" left="#D7AC6B" right="#C69A58" sw={1} />
          <line className="iso-tape" x1={P(136, 157, 33)[0]} y1={P(136, 157, 33)[1]} x2={P(158, 157, 33)[0]} y2={P(158, 157, 33)[1]} stroke="#FF5A36" strokeWidth="3" strokeLinecap="round" />
          {/* tape dispenser */}
          <Box x={162} y={152} z={22} w={8} d={6} h={5} top="#14213D" left="#14213D" right="#0B1428" sw={.8} />
          {/* worker */}
          <g>
            <Box x={150} y={170} w={9} d={7} h={22} top="#14213D" left="#14213D" right="#0B1428" sw={1} />
            <circle cx={P(154, 173, 30)[0]} cy={P(154, 173, 30)[1]} r="5.5" fill="#8D5A3B" stroke={S} strokeWidth="1" />
            <path d={`M${P(150, 173, 33)[0]} ${P(150, 173, 33)[1]} a 6 4 0 0 1 9 -2`} fill="#FF5A36" stroke={S} strokeWidth="1" />
          </g>
        </g>

        {/* 7 conveyor + van + scooter */}
        <g className="rise" style={{ ["--i" as any]: 7 }}>
          <polygon points={pts([[170, 108, 26], [214, 122, 21], [214, 132, 21], [170, 118, 26]])} fill="#6B7280" stroke={S} strokeWidth="1" />
          {Array.from({ length: 6 }).map((_, i) => { const t = i / 5; const a = P(172 + t * 40, 109 + t * 13, 26 - t * 5), b = P(172 + t * 40, 118 + t * 13, 26 - t * 5); return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#9AA3B5" strokeWidth="1" />; })}
          {[[176, 118], [208, 130]].map(([a, b], i) => { const [x1, y1] = P(a, b, 0), [x2, y2] = P(a, b, 24 - i * 3); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={S} strokeWidth="1.6" />; })}
          {!loaded && shutter > 0.6 && <Box x={px} y={py} z={pz} w={13} d={10} h={10} top="#E9C48A" left="#D7AC6B" right="#C69A58" sw={1} />}

          {/* van in loading bay */}
          <Box x={200} y={60} w={52} d={30} h={30} z={4} top="#FFFFFF" left="#FFFFFF" right="#ECE7E1" />
          <Box x={252} y={62} w={14} d={26} h={20} z={4} top="#ECE7E1" left="#FFFFFF" right="#BFD3EA" />
          <polygon points={pts([[200, 90, 14], [252, 90, 14], [252, 90, 19], [200, 90, 19]])} fill="#FF5A36" />
          <text transform={faceY(206, 90, 30)} fontSize="10" fontWeight="800" fill="#14213D" fontFamily="'Plus Jakarta Sans',Arial">pola</text>
          {[[208, 90], [244, 90], [260, 88]].map(([a, b], i) => { const [x, y] = P(a, b, 4); return <ellipse key={i} cx={x} cy={y} rx="6" ry="6.5" style={{ fill: "var(--iso-stroke)" }} />; })}

          {/* scooter rider */}
          <g>
            {[[206, 165], [222, 165]].map(([a, b], i) => { const [x, y] = P(a, b, 3); return <ellipse key={i} cx={x} cy={y} rx="4.5" ry="5" style={{ fill: "var(--iso-stroke)" }} />; })}
            <Box x={204} y={160} z={4} w={22} d={6} h={8} top="#FFB703" left="#FFB703" right="#E0A000" sw={1} />
            <Box x={204} y={158} z={12} w={10} d={10} h={9} top="#FF5A36" left="#FF5A36" right="#E14A28" sw={1} />
            <Box x={214} y={161} z={12} w={6} d={5} h={14} top="#14213D" left="#14213D" right="#0B1428" sw={1} />
            <circle cx={P(217, 163, 31)[0]} cy={P(217, 163, 31)[1]} r="5" fill="#FFFFFF" stroke={S} strokeWidth="1.2" />
          </g>
        </g>

        {/* 9 lamps (back row) */}
        <g className="rise" style={{ ["--i" as any]: 9 }}>
          <Lamp x={228} y={110} lit /><Lamp x={284} y={110} lit /><Lamp x={392} y={110} lit />
        </g>

        {/* 10 tuk-tuk */}
        <g className="rise" style={{ ["--i" as any]: 10 }}>
          <Tuk3D tx={tx} cargo={loaded} />
        </g>
        {/* 8 coastal home + palms */}
        <g className="rise" style={{ ["--i" as any]: 8 }}>
          <Box x={312} y={164} w={44} d={36} h={30} top="var(--iso-wall-l)" left="var(--iso-wall-l)" right="var(--iso-wall-r)" />
          <Box x={308} y={160} z={30} w={52} d={44} h={5} top="#C8553D" left="#B4472F" right="#9E3D27" />
          <Windows x0={316} x1={352} y={200} z0={4} z1={26} cols={3} rows={1} lit={[0, 2]} />
          <polygon points={pts([[338, 200, 0], [348, 200, 0], [348, 200, 18], [338, 200, 18]])} fill="#2A9D8F" stroke={S} strokeWidth="1" />
          <Palm x={372} y={176} /><Palm x={300} y={212} /><Palm x={384} y={214} />
          {/* parcel at door when delivered */}
          {status === 2 && <Box x={322} y={150} w={11} d={9} h={9} top="#E9C48A" left="#D7AC6B" right="#C69A58" sw={1} />}
        </g>

        {/* lamps (front row) + window glow */}
        <g className="rise" style={{ ["--i" as any]: 9 }}>
          <Lamp x={262} y={150} lit /><Lamp x={366} y={150} lit />
          <ellipse className="iso-night" cx={P(334, 204, 0)[0]} cy={P(334, 204, 0)[1]} rx="40" ry="14" fill="url(#glow)" />
        </g>
      </svg>
      <div className={`iso-status s${status}`} aria-live="polite">
        <i aria-hidden /> <span key={status}>Parcel PL-0291 · {labels[status]}</span>
      </div>
    </div>
  );
}
