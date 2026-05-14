// shared.jsx — primitives, icons, mock data for Pasha Shu Trainer

// ────────────────────────── ICONS ──────────────────────────
// Minimal stroke icons, 1.5px, current color. 20×20 viewbox.
const Icon = ({ d, size = 20, stroke = 1.5, fill = "none", style }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill={fill}
    stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
    style={style}>
    {typeof d === "string" ? <path d={d} /> : d}
  </svg>
);

const I = {
  home: <Icon d="M3 9.5L10 3l7 6.5V17a1 1 0 01-1 1h-3v-5h-6v5H4a1 1 0 01-1-1V9.5z" />,
  flame: <Icon d="M10 18c-3.3 0-6-2.5-6-5.6 0-2.8 2-4.8 3-5.8 0 1.5.8 2.3 1.7 2.3 1.4 0 1.3-2.2 1.3-3.9 0-1.5.5-2.5 1.5-3 0 4 4.5 5.4 4.5 10.4 0 3.1-2.7 5.6-6 5.6z" />,
  pulse: <Icon d="M2 10h3l2-5 3 10 2-6 2 3h4" />,
  dumbbell: <Icon d="M2 8v4M5 6v8M8 9h4M15 6v8M18 8v4" />,
  stop: <Icon d="M6 6h8v8H6z" />,
  play: <Icon d="M7 5l8 5-8 5V5z" fill="currentColor" stroke="none" />,
  pause: <Icon d={<><rect x="6" y="5" width="3" height="10" rx="0.5" fill="currentColor"/><rect x="11" y="5" width="3" height="10" rx="0.5" fill="currentColor"/></>} />,
  chev: <Icon d="M7 4l6 6-6 6" />,
  chevL: <Icon d="M13 4l-6 6 6 6" />,
  chevD: <Icon d="M4 7l6 6 6-6" />,
  plus: <Icon d="M10 4v12M4 10h12" />,
  check: <Icon d="M4 10l4 4 8-8" />,
  x: <Icon d="M5 5l10 10M15 5L5 15" />,
  bell: <Icon d="M5 8a5 5 0 0110 0v3l2 3H3l2-3V8zM8 16a2 2 0 004 0" />,
  spark: <Icon d="M10 2v4M10 14v4M2 10h4M14 10h4M4.5 4.5l2.5 2.5M13 13l2.5 2.5M4.5 15.5L7 13M13 7l2.5-2.5" />,
  trend: <Icon d="M2 14l5-5 4 3 7-7M14 5h4v4" />,
  trendD: <Icon d="M2 6l5 5 4-3 7 7M14 15h4v-4" />,
  msg: <Icon d="M3 5a2 2 0 012-2h10a2 2 0 012 2v7a2 2 0 01-2 2H8l-4 3v-3H5a2 2 0 01-2-2V5z" />,
  user: <Icon d="M10 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM3 18c0-3.3 3.1-5 7-5s7 1.7 7 5" />,
  users: <Icon d="M7 11a3 3 0 100-6 3 3 0 000 6zM1 18c0-3 2.7-4.5 6-4.5s6 1.5 6 4.5M14 11a3 3 0 100-6M19 18c0-2.5-1.5-4.2-4-4.5" />,
  search: <Icon d="M9 16a7 7 0 100-14 7 7 0 000 14zM18 18l-4-4" />,
  calendar: <Icon d="M4 5h12a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zM3 8h14M7 3v3M13 3v3" />,
  filter: <Icon d="M3 5h14M5 10h10M8 15h4" />,
  layers: <Icon d="M10 3l8 4-8 4-8-4 8-4zM2 11l8 4 8-4M2 15l8 4 8-4" />,
  target: <Icon d="M10 18a8 8 0 100-16 8 8 0 000 16zM10 14a4 4 0 100-8 4 4 0 000 8zM10 11a1 1 0 100-2 1 1 0 000 2z" fill="currentColor" />,
  heart: <Icon d="M10 17S3 12 3 7.5C3 5 5 3 7.5 3c1.5 0 2.5 1 2.5 1s1-1 2.5-1C15 3 17 5 17 7.5c0 4.5-7 9.5-7 9.5z" />,
  video: <Icon d="M3 6a2 2 0 012-2h7a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V6zM14 9l4-2v6l-4-2" />,
  cog: <Icon d="M10 13a3 3 0 100-6 3 3 0 000 6zM10 2v2M10 16v2M2 10h2M16 10h2M4.5 4.5l1.4 1.4M14.1 14.1l1.4 1.4M4.5 15.5l1.4-1.4M14.1 5.9l1.4-1.4" />,
  bolt: <Icon d="M11 2L4 12h5l-1 6 7-10h-5l1-6z" />,
  brain: <Icon d="M7 5a2 2 0 012-2h0a2 2 0 012 2v0a2 2 0 012 2v2a2 2 0 01-2 2v3a2 2 0 01-2 2h0a2 2 0 01-2-2v0a2 2 0 01-2-2v-2a2 2 0 010-4z" />,
  share: <Icon d="M14 7a2 2 0 100-4 2 2 0 000 4zM14 17a2 2 0 100-4 2 2 0 000 4zM6 12a2 2 0 100-4 2 2 0 000 4zM8 11l4 2M8 9l4-2" />,
  more: <Icon d={<><circle cx="5" cy="10" r="1.3" fill="currentColor" stroke="none"/><circle cx="10" cy="10" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1.3" fill="currentColor" stroke="none"/></>} />,
  arrow: <Icon d="M4 10h12M12 6l4 4-4 4" />,
  arrowU: <Icon d="M10 16V4M6 8l4-4 4 4" />,
  arrowD: <Icon d="M10 4v12M6 12l4 4 4-4" />,
  edit: <Icon d="M4 16h3L17 6l-3-3L4 13v3z" />,
  copy: <Icon d="M6 6V4a1 1 0 011-1h9a1 1 0 011 1v9a1 1 0 01-1 1h-2M4 6h9a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1z" />,
  download: <Icon d="M10 3v10M6 9l4 4 4-4M3 17h14" />,
  fire: <Icon d="M10 18c-3.3 0-6-2.5-6-5.6 0-2.8 2-4.8 3-5.8 0 1.5.8 2.3 1.7 2.3 1.4 0 1.3-2.2 1.3-3.9 0-1.5.5-2.5 1.5-3 0 4 4.5 5.4 4.5 10.4 0 3.1-2.7 5.6-6 5.6z" fill="currentColor" />,
  drop: <Icon d="M10 3s-5 5.5-5 9.5a5 5 0 0010 0c0-4-5-9.5-5-9.5z" />,
  moon: <Icon d="M16 12a6 6 0 01-8.5-7 7 7 0 109 7z" />,
  sun: <Icon d="M10 14a4 4 0 100-8 4 4 0 000 8zM10 2v1M10 17v1M2 10h1M17 10h1M4.2 4.2l.7.7M15.1 15.1l.7.7M4.2 15.8l.7-.7M15.1 4.9l.7-.7" />,
  apple: <Icon d="M13 3c-1 0-2 .5-2.5 1.5C10 3.5 9 3 8 3c-2.5 0-5 2.5-5 6 0 4 3 8 5 8 1 0 1.5-1 2.5-1s1.5 1 2.5 1c2 0 5-4 5-8 0-2.5-2-5-5-5z" />,
};

// ────────────────────────── PRIMITIVES ──────────────────────────

function Tag({ kind = "default", children, style }) {
  const kinds = {
    default: { color: 'var(--muted)', border: '1px solid var(--line)', background: 'var(--surface)' },
    positive: { color: 'var(--positive)', border: '1px solid color-mix(in oklch, var(--positive) 30%, transparent)', background: 'var(--positive-soft)' },
    warning: { color: 'var(--accent-ink)', border: '1px solid color-mix(in oklch, var(--warning) 30%, transparent)', background: 'var(--warning-soft)' },
    danger: { color: 'var(--danger)', border: '1px solid color-mix(in oklch, var(--danger) 30%, transparent)', background: 'var(--danger-soft)' },
    info: { color: 'var(--info)', border: '1px solid color-mix(in oklch, var(--info) 30%, transparent)', background: 'var(--info-soft)' },
    ink: { color: 'var(--bg)', background: 'var(--ink)', border: '1px solid var(--ink)' },
  };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      fontFamily: 'var(--ff-mono)', fontSize: 10, textTransform: 'uppercase',
      letterSpacing: '0.08em', padding: '3px 7px', borderRadius: 4,
      lineHeight: 1, fontWeight: 500,
      ...kinds[kind], ...style,
    }}>{children}</span>
  );
}

// Inline sparkline — vals are 0..1 normalized
function Spark({ vals = [], w = 80, h = 24, color = 'var(--ink)', fill = false }) {
  if (!vals.length) return null;
  const max = Math.max(...vals), min = Math.min(...vals);
  const range = max - min || 1;
  const pts = vals.map((v, i) => {
    const x = (i / (vals.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 4) - 2;
    return [x, y];
  });
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  const area = d + ` L${w},${h} L0,${h} Z`;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block' }}>
      {fill && <path d={area} fill={color} fillOpacity="0.12" />}
      <path d={d} fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Avatar with monogram or color
function Avatar({ name = "PS", color = "oklch(0.65 0.10 30)", size = 32, src }) {
  if (src) {
    return <div style={{
      width: size, height: size, borderRadius: '50%',
      backgroundImage: `url(${src})`, backgroundSize: 'cover', backgroundPosition: 'center',
      border: '1px solid var(--line)',
    }} />;
  }
  const init = name.split(' ').map(s => s[0]).join('').slice(0, 2).toUpperCase();
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: color, color: 'white',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--ff-mono)', fontSize: size * 0.36, fontWeight: 600,
      letterSpacing: -0.02, flexShrink: 0,
    }}>{init}</div>
  );
}

// Section header inside screens
function SectionHead({ eyebrow, title, action }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 }}>
      <div>
        {eyebrow && <div className="psh-eyebrow" style={{ marginBottom: 4 }}>{eyebrow}</div>}
        <div className="psh-display" style={{ fontSize: 22, lineHeight: 1.1, color: 'var(--ink)' }}>{title}</div>
      </div>
      {action}
    </div>
  );
}

// Mini bar chart
function BarChart({ data = [], h = 80, accentIdx = null }) {
  const max = Math.max(...data.map(d => d.v));
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: h, width: '100%' }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          <div style={{
            width: '100%', height: `${(d.v / max) * (h - 18)}px`,
            background: accentIdx === i ? 'var(--ink)' : (d.dim ? 'var(--line)' : 'var(--ink-2)'),
            opacity: d.dim ? 0.4 : 1,
            borderRadius: 2,
          }} />
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: 9, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{d.l}</div>
        </div>
      ))}
    </div>
  );
}

// Line chart with axis
function LineChart({ series = [], w = 320, h = 140, y0 = 0, y1 = 100 }) {
  const pad = { t: 12, r: 8, b: 18, l: 28 };
  const innerW = w - pad.l - pad.r;
  const innerH = h - pad.t - pad.b;
  const xs = series[0]?.data?.length || 1;
  const xPos = i => pad.l + (i / (xs - 1)) * innerW;
  const yPos = v => pad.t + (1 - (v - y0) / (y1 - y0)) * innerH;
  const yTicks = 4;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block', overflow: 'visible' }}>
      {/* y grid */}
      {Array.from({ length: yTicks + 1 }, (_, i) => {
        const y = pad.t + (i / yTicks) * innerH;
        const v = y1 - (i / yTicks) * (y1 - y0);
        return (
          <g key={i}>
            <line x1={pad.l} y1={y} x2={w - pad.r} y2={y} stroke="var(--line)" strokeWidth="1" strokeDasharray={i ? "2 3" : ""} />
            <text x={pad.l - 6} y={y + 3} fontSize="9" fontFamily="var(--ff-mono)" fill="var(--muted)" textAnchor="end">{Math.round(v)}</text>
          </g>
        );
      })}
      {/* series */}
      {series.map((s, si) => {
        const d = s.data.map((v, i) => (i ? 'L' : 'M') + xPos(i).toFixed(1) + ',' + yPos(v).toFixed(1)).join(' ');
        return (
          <g key={si}>
            {s.fill && (
              <path d={d + ` L${xPos(xs - 1)},${pad.t + innerH} L${xPos(0)},${pad.t + innerH} Z`}
                fill={s.color || 'var(--ink)'} fillOpacity="0.08" />
            )}
            <path d={d} fill="none" stroke={s.color || 'var(--ink)'}
              strokeWidth={s.thin ? 1.2 : 1.8}
              strokeDasharray={s.dash || ""}
              strokeLinecap="round" strokeLinejoin="round" />
            {s.dots && s.data.map((v, i) => (
              <circle key={i} cx={xPos(i)} cy={yPos(v)} r="2.5" fill="var(--surface)" stroke={s.color || 'var(--ink)'} strokeWidth="1.2" />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

// Image placeholder (striped, with caption)
function ImgSlot({ w = '100%', h = 160, label = "image", style }) {
  return (
    <div style={{
      width: w, height: h, position: 'relative', overflow: 'hidden',
      borderRadius: 8, background: 'var(--surface-2)',
      backgroundImage: 'repeating-linear-gradient(135deg, transparent 0 6px, color-mix(in oklch, var(--line) 60%, transparent) 6px 7px)',
      border: '1px solid var(--line)',
      ...style,
    }}>
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'var(--ff-mono)', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em',
        color: 'var(--subtle)',
      }}>{label}</div>
    </div>
  );
}

// ────────────────────────── MOCK DATA ──────────────────────────

const ATHLETES = [
  { id: 1, name: 'Анна Орлова', tag: 'Hypertrophy · W7', adherence: 92, mood: 4, fatigue: 'Optimal', readiness: 88, last: '5h ago', flag: null, hue: 30 },
  { id: 2, name: 'Дима Кудрин', tag: 'Powerlifting · Peak', adherence: 100, mood: 5, fatigue: 'Optimal', readiness: 94, last: '1d ago', flag: 'streak', hue: 200 },
  { id: 3, name: 'Maya Lindqvist', tag: 'Strength · Base', adherence: 67, mood: 2, fatigue: 'High', readiness: 54, last: '3d ago', flag: 'risk', hue: 280 },
  { id: 4, name: 'Олег Шарф', tag: 'Lifestyle · Recomp', adherence: 81, mood: 3, fatigue: 'Moderate', readiness: 71, last: '12h ago', flag: null, hue: 145 },
  { id: 5, name: 'Карина Тен', tag: 'Hypertrophy · W3', adherence: 95, mood: 5, fatigue: 'Optimal', readiness: 90, last: '2h ago', flag: null, hue: 350 },
  { id: 6, name: 'Юра Петров', tag: 'Beginner · W2', adherence: 44, mood: 2, fatigue: '—', readiness: 60, last: '5d ago', flag: 'churn', hue: 60 },
  { id: 7, name: 'Sara Vance', tag: 'Strength · Block 2', adherence: 88, mood: 4, fatigue: 'Optimal', readiness: 82, last: '20h ago', flag: null, hue: 170 },
  { id: 8, name: 'Лев Михайлов', tag: 'Powerlifting · W5', adherence: 100, mood: 4, fatigue: 'Moderate', readiness: 79, last: '4h ago', flag: null, hue: 110 },
];

const TODAY_WORKOUT = {
  block: 'Hypertrophy · Block 2',
  week: 'Week 4 / 6',
  day: 'Lower · Push',
  est: '54 min',
  exercises: [
    { name: 'Back Squat', sets: '4 × 6', load: '@ 82.5 kg', rpe: 'RPE 7-8', note: 'Pause 1s in the hole', done: true },
    { name: 'Romanian Deadlift', sets: '3 × 8', load: '@ 70 kg', rpe: 'RPE 7', note: 'Slow eccentric', done: true },
    { name: 'Bulgarian Split Squat', sets: '3 × 10 e/s', load: 'DB 16 kg', rpe: 'RPE 8', note: '', done: false, active: true },
    { name: 'Leg Press', sets: '3 × 12', load: '@ 140 kg', rpe: 'RPE 7', note: '', done: false },
    { name: 'Standing Calf', sets: '4 × 15', load: '@ 60 kg', rpe: 'RPE 8', note: '', done: false },
  ],
};

Object.assign(window, {
  I, Icon, Tag, Spark, Avatar, SectionHead, BarChart, LineChart, ImgSlot,
  ATHLETES, TODAY_WORKOUT,
});
