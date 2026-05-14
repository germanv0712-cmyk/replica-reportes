const { useState, useEffect, useRef, useMemo, useCallback } = React;

function Avatar({ name, size = "md", color }) {
  const initials = name.split(" ").map(n => n[0]).slice(0,2).join("").toUpperCase();
  const cls = `avatar${size === "sm" ? " sm" : size === "xs" ? " xs" : ""}`;
  const palette = ["#D4F458", "#FFD56B", "#A8E6CF", "#FFB5A7", "#B5D8FA", "#E6C5F9"];
  const bg = color || palette[name.charCodeAt(0) % palette.length];
  return <span className={cls} style={{ background: bg, color: "#1A2018" }}>{initials}</span>;
}

function AvatarStack({ names = [], max = 4 }) {
  const shown = names.slice(0, max);
  const more = names.length - shown.length;
  return (
    <div style={{ display: "flex" }}>
      {shown.map((n, i) => (
        <div key={i} style={{ marginLeft: i ? -6 : 0, border: "1.5px solid var(--surface)", borderRadius: "50%" }}>
          <Avatar name={n} size="sm" />
        </div>
      ))}
      {more > 0 && (
        <div style={{ marginLeft: -6, border: "1.5px solid var(--surface)", borderRadius: "50%" }}>
          <span className="avatar sm" style={{ background: "var(--bg-2)", color: "var(--muted)" }}>+{more}</span>
        </div>
      )}
    </div>
  );
}

function Chip({ children, tone, dot, style }) {
  return <span className={`chip${tone ? " " + tone : ""}${dot ? " dot" : ""}`} style={style}>{children}</span>;
}

function ProgressRing({ value = 0, size = 36, stroke = 3 }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const dash = c * (value / 100);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" strokeWidth={stroke} className="ring-bg" />
      <circle cx={size/2} cy={size/2} r={r} fill="none" strokeWidth={stroke}
        className="ring-fg" strokeLinecap="round"
        strokeDasharray={`${dash} ${c}`} transform={`rotate(-90 ${size/2} ${size/2})`} />
    </svg>
  );
}

function Sparkline({ data = [], w = 80, h = 30, color = "var(--lime-deep)" }) {
  if (!data.length) return null;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 4) - 2;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"/>
    </svg>
  );
}

function PhotoSlot({ label = "foto", w = 80, h = 80, tone = "warm" }) {
  const colors = tone === "warm" ? ["#E8E0D0", "#D6C9B0"] : tone === "cool" ? ["#D4DEE8", "#C2D0DC"] : ["#E0E5D0", "#CFD8B8"];
  return (
    <div style={{
      width: w, height: h, borderRadius: 8,
      background: `repeating-linear-gradient(135deg, ${colors[0]} 0 8px, ${colors[1]} 8px 16px)`,
      display: "grid", placeItems: "center",
      fontFamily: "var(--font-mono)", fontSize: 9,
      color: "rgba(15,16,17,0.55)", overflow: "hidden", flexShrink: 0,
    }}>{label}</div>
  );
}

function BarChart({ data, w = 600, h = 200, accent = "var(--lime)" }) {
  const max = Math.max(...data.map(d => d.value));
  const bw = w / data.length;
  const pad = bw * 0.25;
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h + 28}`} style={{ overflow: "visible" }}>
      {[0, 0.25, 0.5, 0.75, 1].map(t => (
        <line key={t} x1={0} x2={w} y1={h * t} y2={h * t} stroke="var(--border)" strokeWidth="1" strokeDasharray={t === 1 ? "0" : "3 3"} />
      ))}
      {data.map((d, i) => {
        const bh = (d.value / max) * (h - 8);
        return (
          <g key={i}>
            <rect x={i * bw + pad} y={h - bh} width={bw - pad * 2} height={bh} fill={d.highlight ? accent : "var(--ink)"} rx="3" />
            <text x={i * bw + bw / 2} y={h + 16} textAnchor="middle" fontSize="10.5" fill="var(--muted)" fontFamily="var(--font-mono)">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

function AreaChart({ data, w = 800, h = 220 }) {
  if (!data.length) return null;
  const min = Math.min(...data.map(d => d.v));
  const max = Math.max(...data.map(d => d.v));
  const range = max - min || 1;
  const px = (i) => (i / (data.length - 1)) * w;
  const py = (v) => h - ((v - min) / range) * (h - 20) - 10;
  const linePts = data.map((d, i) => `${px(i)},${py(d.v)}`).join(" ");
  const areaPts = `0,${h} ${linePts} ${w},${h}`;
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h + 22}`} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="ag" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#D4F458" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#D4F458" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 0.5, 1].map(t => (
        <line key={t} x1={0} x2={w} y1={h * t + 10} y2={h * t + 10} stroke="var(--border)" strokeDasharray="3 3" />
      ))}
      <polygon points={areaPts} fill="url(#ag)" />
      <polyline points={linePts} fill="none" stroke="var(--lime-deep)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {data.map((d, i) => i % Math.ceil(data.length / 7) === 0 && (
        <text key={i} x={px(i)} y={h + 18} textAnchor="middle" fontSize="10.5" fill="var(--muted)" fontFamily="var(--font-mono)">{d.label}</text>
      ))}
    </svg>
  );
}

window.Avatar = Avatar;
window.AvatarStack = AvatarStack;
window.Chip = Chip;
window.ProgressRing = ProgressRing;
window.Sparkline = Sparkline;
window.PhotoSlot = PhotoSlot;
window.BarChart = BarChart;
window.AreaChart = AreaChart;
