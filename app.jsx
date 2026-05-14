// app.jsx — Main composition: brand intro + design canvas with all artboards
// + Tweaks panel for theme/density/typography/palette/blocks

const DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "light",
  "density": "default",
  "type": "editorial",
  "palette": "warm",
  "showAI": true,
  "showRecovery": true,
  "showMarketplace": true
}/*EDITMODE-END*/;

function Themed({ tweaks, children, style }) {
  return (
    <div
      data-theme={tweaks.theme}
      data-density={tweaks.density === 'default' ? null : tweaks.density}
      data-palette={tweaks.palette === 'warm' ? null : tweaks.palette}
      data-type={tweaks.type === 'editorial' ? null : tweaks.type}
      className="psh"
      style={{ width: '100%', height: '100%', ...style }}
    >
      {children}
    </div>
  );
}

// Brand intro artboard
function BrandIntro({ tweaks }) {
  return (
    <Themed tweaks={tweaks} style={{ padding: '56px 56px', overflow: 'hidden', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 32, right: 36, display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 36, height: 36, background: 'var(--ink)', color: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8, fontFamily: 'var(--ff-display)', fontStyle: 'italic', fontSize: 20, letterSpacing: '-0.02em' }}>p̆</div>
        <div>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--muted)' }}>Pasha Shu Trainer</div>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: 9, color: 'var(--subtle)' }}>v.2.4 · 2026</div>
        </div>
      </div>

      <div className="psh-eyebrow" style={{ marginBottom: 12 }}>Brand · Манифест</div>
      <div className="psh-display" style={{ fontSize: 96, lineHeight: 0.92, letterSpacing: '-0.025em', color: 'var(--ink)', marginBottom: 16, maxWidth: '92%' }}>
        Pasha Shu<br/>
        Trainer.
      </div>
      <div className="psh-display psh-italic" style={{ fontSize: 32, lineHeight: 1.15, color: 'var(--ink-2)', marginBottom: 36, maxWidth: '78%' }}>
        Твой любимый тренер — всегда рядом.
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32, marginTop: 32 }}>
        {[
          { e: '1', t: 'Силовая аналитика', s: 'auto 1RM, volume landmarks, fatigue, AI-progression.' },
          { e: '2', t: 'Сопровождение', s: 'Check-ins, mood, привычки, streaks. Человеческая коммуникация.' },
          { e: '3', t: 'Программирование', s: 'Блоки, циклы, шаблоны. Часы жизни тренера.' },
          { e: '4', t: 'Технический разбор', s: 'Видео, разметка, AI-анализ техники, side-by-side.' },
        ].map(p => (
          <div key={p.e} style={{ borderTop: '1px solid var(--line)', paddingTop: 14 }}>
            <div style={{ fontFamily: 'var(--ff-display)', fontSize: 36, fontStyle: 'italic', color: 'var(--accent)', lineHeight: 0.9, marginBottom: 8 }}>{p.e}.</div>
            <div style={{ fontSize: 16, fontWeight: 500, color: 'var(--ink)', marginBottom: 4 }}>{p.t}</div>
            <div style={{ fontSize: 12.5, color: 'var(--muted)', lineHeight: 1.4 }}>{p.s}</div>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 32, left: 56, right: 56, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid var(--line)', paddingTop: 16 }}>
        <div style={{ fontFamily: 'var(--ff-mono)', fontSize: 10.5, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Hi-fi prototype · клиент (iOS) + тренер (web)
        </div>
        <div style={{ fontFamily: 'var(--ff-mono)', fontSize: 10.5, color: 'var(--subtle)' }}>
          включи Tweaks → справа сверху · тема, плотность, палитра
        </div>
      </div>
    </Themed>
  );
}

// Wrappers that respect tweaks
function ClientWrap({ tweaks, children }) {
  return (
    <Themed tweaks={tweaks}>
      <ClientFrame dark={tweaks.theme === 'dark'}>{children}</ClientFrame>
    </Themed>
  );
}

function TrainerWrap({ tweaks, children, ...rest }) {
  return (
    <Themed tweaks={tweaks}>
      <TrainerFrame dark={tweaks.theme === 'dark'} {...rest}>{children}</TrainerFrame>
    </Themed>
  );
}

// ─────────── Custom palette picker (named palettes with named values) ───────────
function PaletteChips({ value, onChange }) {
  const opts = [
    { id: 'warm', label: 'Warm cream', swatches: ['#f5f1ea', '#1a1814', 'oklch(0.62 0.14 35)'] },
    { id: 'ink',  label: 'Ink',         swatches: ['#ffffff', '#0a0a0a', 'oklch(0.45 0.18 270)'] },
    { id: 'moss', label: 'Moss',        swatches: ['#f0efea', '#1a1814', 'oklch(0.45 0.08 145)'] },
    { id: 'rust', label: 'Rust',        swatches: ['#f5f1ea', '#1a1814', 'oklch(0.55 0.16 35)'] },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
      {opts.map(o => {
        const on = o.id === value;
        return (
          <button key={o.id} onClick={() => onChange(o.id)} title={o.label}
            style={{
              display: 'flex', alignItems: 'center', gap: 7,
              padding: '6px 8px', borderRadius: 6,
              border: on ? '1.5px solid #29261b' : '0.5px solid rgba(0,0,0,0.15)',
              background: on ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.3)',
              cursor: 'pointer', font: 'inherit',
              color: '#29261b',
            }}>
            <div style={{ display: 'flex' }}>
              {o.swatches.map((c, i) => (
                <span key={i} style={{
                  width: 12, height: 12, borderRadius: 6,
                  background: c, marginLeft: i ? -4 : 0,
                  border: '0.5px solid rgba(0,0,0,0.1)',
                }} />
              ))}
            </div>
            <span style={{ fontSize: 11, fontWeight: on ? 500 : 400 }}>{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─────────── ROOT ───────────
function App() {
  const [t, setTweak] = useTweaks(DEFAULTS);

  return (
    <>
      <DesignCanvas>
        <DCSection id="brand" title="Pasha Shu Trainer" subtitle="01 · Манифест и дизайн-система">
          <DCArtboard id="intro" label="Бренд / манифест" width={1200} height={760}>
            <BrandIntro tweaks={t} />
          </DCArtboard>
        </DCSection>

        <DCSection id="client-today" title="Клиент · Сегодня" subtitle="02 · Дашборд и плеер тренировки на iOS">
          <DCArtboard id="c-today" label="Home / Today" width={390} height={780}>
            <ClientWrap tweaks={t}><ClientToday /></ClientWrap>
          </DCArtboard>
          <DCArtboard id="c-workout" label="Workout player · активный подход" width={390} height={780}>
            <ClientWrap tweaks={t}><ClientWorkout /></ClientWrap>
          </DCArtboard>
        </DCSection>

        <DCSection id="client-progress" title="Клиент · Прогресс" subtitle="03 · Силовая аналитика и AI-инсайты">
          <DCArtboard id="c-progress" label="Progress dashboard" width={390} height={780}>
            <ClientWrap tweaks={t}><ClientProgress /></ClientWrap>
          </DCArtboard>
          <DCArtboard id="c-checkin" label="Weekly check-in" width={390} height={780}>
            <ClientWrap tweaks={t}><ClientCheckIn /></ClientWrap>
          </DCArtboard>
        </DCSection>

        <DCSection id="client-coach" title="Клиент · Сопровождение" subtitle="04 · Чат с Шу и AI-ассистент, видео-разбор техники">
          <DCArtboard id="c-coach" label="Чат с тренером + AI" width={390} height={780}>
            <ClientWrap tweaks={t}><ClientCoach /></ClientWrap>
          </DCArtboard>
          <DCArtboard id="c-video" label="Видео-разбор техники" width={390} height={780}>
            <ClientWrap tweaks={t}><ClientVideo /></ClientWrap>
          </DCArtboard>
        </DCSection>

        <DCSection id="trainer-team" title="Тренер · Команда" subtitle="05 · Roster, adherence, smart attention">
          <DCArtboard id="t-roster" label="Roster · 32 атлета" width={1200} height={760}>
            <TrainerWrap tweaks={t}><TrainerRoster /></TrainerWrap>
          </DCArtboard>
          <DCArtboard id="t-athlete" label="Athlete · Анна Орлова" width={1200} height={760}>
            <TrainerWrap tweaks={t} url="app.pashashu.trainer/anna"><TrainerAthlete /></TrainerWrap>
          </DCArtboard>
        </DCSection>

        <DCSection id="trainer-prog" title="Тренер · Программирование" subtitle="06 · Periodization builder и видео-ревью с разметкой">
          <DCArtboard id="t-builder" label="Programming · Hypertrophy 10W" width={1200} height={760}>
            <TrainerWrap tweaks={t} url="app.pashashu.trainer/programs"><TrainerBuilder /></TrainerWrap>
          </DCArtboard>
          <DCArtboard id="t-video" label="Video review · Coach's Eye" width={1200} height={760}>
            <TrainerWrap tweaks={t} url="app.pashashu.trainer/video"><TrainerVideo /></TrainerWrap>
          </DCArtboard>
        </DCSection>
      </DesignCanvas>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Тема">
          <TweakRadio
            label="Theme" value={t.theme}
            options={[
              { value: 'light', label: 'Light' },
              { value: 'dark', label: 'Dark' },
            ]}
            onChange={v => setTweak('theme', v)}
          />
        </TweakSection>

        <TweakSection label="Палитра">
          <PaletteChips value={t.palette} onChange={v => setTweak('palette', v)} />
        </TweakSection>

        <TweakSection label="Типографика">
          <TweakRadio
            label="Type" value={t.type}
            options={[
              { value: 'editorial', label: 'Editorial' },
              { value: 'modern', label: 'Modern' },
            ]}
            onChange={v => setTweak('type', v)}
          />
        </TweakSection>

        <TweakSection label="Density">
          <TweakRadio
            label="Density" value={t.density}
            options={[
              { value: 'compact', label: 'Compact' },
              { value: 'default', label: 'Default' },
              { value: 'roomy', label: 'Roomy' },
            ]}
            onChange={v => setTweak('density', v)}
          />
        </TweakSection>

        <TweakSection label="Блоки">
          <TweakToggle label="AI-инсайты" value={t.showAI} onChange={v => setTweak('showAI', v)} />
          <TweakToggle label="Recovery" value={t.showRecovery} onChange={v => setTweak('showRecovery', v)} />
          <TweakToggle label="Marketplace" value={t.showMarketplace} onChange={v => setTweak('showMarketplace', v)} />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
