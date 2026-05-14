// client-screens.jsx — Mobile (iOS) screens for the athlete-facing app

// Wrap content in iOS frame with proper theme
function ClientFrame({ children, dark, noStatus = false, statusDark }) {
  // ios-frame gives us status bar + dynamic island + home indicator
  return (
    <IOSDevice width={390} height={780} dark={dark}>
      <div className="psh" style={{
        height: '100%', overflow: 'auto',
        background: 'var(--bg)',
        paddingTop: noStatus ? 0 : 56,
        paddingBottom: 34,
      }}>
        {children}
      </div>
    </IOSDevice>
  );
}

// Tab bar on bottom of every client screen
function ClientTabBar({ active = 'home' }) {
  const tabs = [
    { id: 'home', label: 'Сегодня', icon: I.home, route: '/client/today' },
    { id: 'progress', label: 'Прогресс', icon: I.trend, route: '/client/progress' },
    { id: 'coach', label: 'Тренер', icon: I.msg, route: '/client/coach' },
    { id: 'me', label: 'Я', icon: I.user, route: '/client/me' },
  ];
  const nav = (route) => { if (route) window.location.hash = '#' + route; };
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 50,
      paddingBottom: 38, paddingTop: 8, paddingLeft: 12, paddingRight: 12,
      background: 'linear-gradient(to top, var(--bg) 60%, transparent)',
      display: 'flex',
    }}>
      <div style={{
        flex: 1, display: 'flex', justifyContent: 'space-around',
        background: 'var(--surface)', border: '1px solid var(--line)',
        borderRadius: 999, padding: '8px 8px',
        boxShadow: '0 4px 18px color-mix(in oklch, var(--ink) 8%, transparent)',
      }}>
        {tabs.map(t => (
          <div key={t.id} onClick={() => nav(t.route)} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: 2, padding: '4px 14px', borderRadius: 999,
            background: active === t.id ? 'var(--ink)' : 'transparent',
            color: active === t.id ? 'var(--bg)' : 'var(--muted)',
            cursor: 'pointer',
          }}>
            <span style={{ display: 'flex' }}>{React.cloneElement(t.icon, { size: 18 })}</span>
            <span style={{ fontSize: 9, fontFamily: 'var(--ff-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {t.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ───────────────────────────── 1. TODAY (home) ─────────────────────────────
function ClientToday() {
  return (
    <>
      <div style={{ padding: '8px 24px 0' }}>
        {/* greeting */}
        <div style={{ marginTop: 8, marginBottom: 18 }}>
          <div className="psh-eyebrow">Среда · 14 мая</div>
          <div className="psh-display" style={{ fontSize: 34, lineHeight: 1.05, marginTop: 6, color: 'var(--ink)' }}>
            Доброе утро,<br/>
            <span className="psh-italic">Анна.</span>
          </div>
        </div>

        {/* readiness card */}
        <div className="psh-card" style={{ padding: 18, marginBottom: 14, position: 'relative', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div>
              <div className="psh-eyebrow">Готовность</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 4 }}>
                <span className="psh-num" style={{ fontSize: 44, fontWeight: 300, letterSpacing: '-0.04em', color: 'var(--ink)' }}>88</span>
                <span className="psh-mono" style={{ fontSize: 13, color: 'var(--muted)' }}>/100</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>HRV 72 · сон 7ч 24м · RHR 54</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <Tag kind="positive">Optimal</Tag>
              <div style={{ marginTop: 8 }}>
                <Spark vals={[60, 62, 71, 65, 78, 82, 88]} w={70} h={28} color="var(--positive)" fill />
              </div>
            </div>
          </div>
          <div style={{ marginTop: 14, padding: 12, background: 'var(--surface-2)', borderRadius: 8, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <div style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 1 }}>{React.cloneElement(I.spark, { size: 16 })}</div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-2)', lineHeight: 1.4 }}>
              Шу пишет: «Сегодня хороший день для рабочих весов. Подними RPE на 0.5 если чувствуешь.»
            </div>
          </div>
        </div>

        {/* today's workout */}
        <div className="psh-eyebrow" style={{ marginBottom: 8, marginTop: 4 }}>Сегодня</div>
        <div className="psh-card" style={{ padding: 0, overflow: 'hidden', marginBottom: 14 }}>
          <div style={{ padding: '16px 18px 14px', borderBottom: '1px solid var(--line)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div className="psh-display" style={{ fontSize: 22, lineHeight: 1.1 }}>Lower · Push</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>Hypertrophy · Block 2 · W4D2</div>
              </div>
              <Tag>54 МИН</Tag>
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
              {['Squat', 'RDL', 'Split', 'Press', 'Calf'].map((e, i) => (
                <div key={i} style={{
                  flex: 1, height: 4, borderRadius: 2,
                  background: i < 2 ? 'var(--ink)' : 'var(--line)',
                }} />
              ))}
            </div>
          </div>
          <div style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>
              2 из 5 · следующее: <span style={{ color: 'var(--ink)', fontWeight: 500 }}>Bulgarian Split Squat</span>
            </div>
            <button className="psh-btn psh-btn-primary" style={{ padding: '10px 18px' }}>
              {React.cloneElement(I.play, { size: 14 })} Продолжить
            </button>
          </div>
        </div>

        {/* streak + habits row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
          <div className="psh-card" style={{ padding: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--accent)' }}>
              {React.cloneElement(I.fire, { size: 16 })}
              <div className="psh-eyebrow" style={{ color: 'var(--accent)' }}>Streak</div>
            </div>
            <div className="psh-num" style={{ fontSize: 32, fontWeight: 300, letterSpacing: '-0.03em', marginTop: 6 }}>23<span style={{ fontSize: 14, color: 'var(--muted)', marginLeft: 4 }}>дн</span></div>
            <div style={{ fontSize: 11, color: 'var(--muted)' }}>личный рекорд — 31</div>
          </div>
          <div className="psh-card" style={{ padding: 14 }}>
            <div className="psh-eyebrow">Привычки</div>
            <div style={{ display: 'flex', gap: 4, marginTop: 8, marginBottom: 6 }}>
              {[1,1,1,0,1,1,1,1,0,1,1,1,1,1].map((v, i) => (
                <div key={i} style={{
                  flex: 1, height: 16, borderRadius: 2,
                  background: v ? 'var(--ink)' : 'var(--line)',
                }} />
              ))}
            </div>
            <div style={{ fontSize: 11, color: 'var(--muted)' }}>сон · вода · 10к шагов</div>
          </div>
        </div>

        {/* check-in nudge */}
        <div className="psh-card" style={{ padding: 14, marginBottom: 100, display: 'flex', alignItems: 'center', gap: 12, borderColor: 'color-mix(in oklch, var(--accent) 30%, var(--line))' }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'var(--accent-soft)', color: 'var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>{React.cloneElement(I.heart, { size: 18 })}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500 }}>Weekly check-in готов</div>
            <div style={{ fontSize: 11, color: 'var(--muted)' }}>5 вопросов · 90 сек</div>
          </div>
          <div style={{ color: 'var(--muted)' }}>{React.cloneElement(I.chev, { size: 16 })}</div>
        </div>
      </div>
      <ClientTabBar active="home" />
    </>
  );
}

// ───────────────────────────── 2. WORKOUT PLAYER ─────────────────────────────
function ClientWorkout() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      {/* header */}
      <div style={{ padding: '14px 20px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button style={{
            width: 36, height: 36, borderRadius: '50%', border: '1px solid var(--line)',
            background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--ink)', cursor: 'pointer',
          }}>{React.cloneElement(I.chevL, { size: 16 })}</button>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div className="psh-eyebrow">Lower · Push</div>
          <div className="psh-mono" style={{ fontSize: 13, marginTop: 1 }}>34:12</div>
        </div>
        <button style={{
          width: 36, height: 36, borderRadius: '50%', border: '1px solid var(--line)',
          background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--ink)', cursor: 'pointer',
        }}>{React.cloneElement(I.more, { size: 16 })}</button>
      </div>

      {/* progress bar */}
      <div style={{ padding: '0 20px 8px' }}>
        <div style={{ display: 'flex', gap: 4 }}>
          {[true, true, false, false, false].map((d, i) => (
            <div key={i} style={{
              flex: 1, height: 3, borderRadius: 2,
              background: d ? 'var(--ink)' : (i === 2 ? 'var(--accent)' : 'var(--line)'),
            }} />
          ))}
        </div>
      </div>

      {/* current exercise hero */}
      <div style={{ padding: '12px 20px 0', flex: 1 }}>
        <div className="psh-eyebrow">Упражнение 3 / 5</div>
        <div className="psh-display" style={{ fontSize: 30, lineHeight: 1.05, marginTop: 6, color: 'var(--ink)' }}>
          Bulgarian<br/>Split Squat
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
          <Tag>3 × 10 E/S</Tag>
          <Tag>DB 16 KG</Tag>
          <Tag kind="warning">RPE 8</Tag>
        </div>

        {/* video placeholder */}
        <div style={{ position: 'relative', marginTop: 14, borderRadius: 12, overflow: 'hidden', background: '#1a1814', height: 160 }}>
          <div style={{ position: 'absolute', inset: 0,
            backgroundImage: 'repeating-linear-gradient(135deg, transparent 0 8px, rgba(255,255,255,0.04) 8px 9px)' }} />
          <div style={{
            position: 'absolute', top: 10, left: 10,
            fontFamily: 'var(--ff-mono)', fontSize: 9, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em',
          }}>demo · форма Шу</div>
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              width: 52, height: 52, borderRadius: '50%',
              background: 'rgba(255,255,255,0.9)', color: '#1a1814',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{React.cloneElement(I.play, { size: 20 })}</div>
          </div>
        </div>

        {/* set tracker */}
        <div style={{ marginTop: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <div className="psh-eyebrow">Подходы</div>
            <button style={{
              background: 'none', border: 'none', color: 'var(--muted)',
              fontFamily: 'var(--ff-mono)', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4,
            }}>{React.cloneElement(I.edit, { size: 12 })} ред.</button>
          </div>
          {[
            { n: 1, w: '14', r: '10', rpe: '7', done: true },
            { n: 2, w: '16', r: '10', rpe: '8', done: true, active: false },
            { n: 3, w: '16', r: '10', rpe: '—', done: false, active: true },
          ].map(s => (
            <div key={s.n} style={{
              display: 'grid', gridTemplateColumns: '32px 1fr 1fr 1fr 48px',
              alignItems: 'center', gap: 8, padding: '12px 12px',
              background: s.active ? 'var(--ink)' : (s.done ? 'var(--surface-2)' : 'var(--surface)'),
              color: s.active ? 'var(--bg)' : 'var(--ink)',
              border: '1px solid', borderColor: s.active ? 'var(--ink)' : 'var(--line)',
              borderRadius: 10, marginBottom: 6,
              fontFamily: 'var(--ff-mono)', fontSize: 13,
            }}>
              <div style={{ fontWeight: 500, opacity: 0.6, fontSize: 11 }}>SET {s.n}</div>
              <div><span style={{ fontSize: 16 }}>{s.w}</span><span style={{ fontSize: 10, opacity: 0.6, marginLeft: 3 }}>KG</span></div>
              <div><span style={{ fontSize: 16 }}>{s.r}</span><span style={{ fontSize: 10, opacity: 0.6, marginLeft: 3 }}>REPS</span></div>
              <div><span style={{ fontSize: 16 }}>{s.rpe}</span><span style={{ fontSize: 10, opacity: 0.6, marginLeft: 3 }}>RPE</span></div>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                {s.done ? React.cloneElement(I.check, { size: 16, style: { color: 'var(--positive)' } }) :
                  (s.active ? <div style={{ fontSize: 9, opacity: 0.7, textTransform: 'uppercase', letterSpacing: '0.06em' }}>текущий</div> : null)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* footer action */}
      <div style={{ padding: '12px 20px 30px', display: 'flex', gap: 10 }}>
        <button className="psh-btn psh-btn-ghost" style={{ flex: 1, justifyContent: 'center', padding: '14px 0' }}>
          {React.cloneElement(I.pause, { size: 14 })} Пауза 90с
        </button>
        <button className="psh-btn psh-btn-primary" style={{ flex: 1.5, justifyContent: 'center', padding: '14px 0' }}>
          {React.cloneElement(I.check, { size: 16 })} Подход закрыт
        </button>
      </div>
    </div>
  );
}

// ───────────────────────────── 3. PROGRESS ─────────────────────────────
function ClientProgress() {
  return (
    <>
      <div style={{ padding: '12px 24px 0' }}>
        <div style={{ marginTop: 8, marginBottom: 16 }}>
          <div className="psh-eyebrow">Прогресс · 6 недель</div>
          <div className="psh-display" style={{ fontSize: 30, lineHeight: 1.05, marginTop: 4 }}>
            Ты сильнее,<br />
            <span className="psh-italic">чем месяц назад.</span>
          </div>
        </div>

        {/* 1RM card */}
        <div className="psh-card" style={{ padding: 16, marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 4 }}>
            <div className="psh-eyebrow">Back Squat · est. 1RM</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--positive)' }}>
              {React.cloneElement(I.trend, { size: 12 })}
              <span style={{ fontFamily: 'var(--ff-mono)', fontSize: 11, fontWeight: 500 }}>+7.5 KG · 6W</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span className="psh-num" style={{ fontSize: 36, fontWeight: 300, letterSpacing: '-0.03em' }}>112.5</span>
            <span className="psh-mono" style={{ fontSize: 12, color: 'var(--muted)' }}>KG</span>
          </div>
          <div style={{ marginTop: 10 }}>
            <LineChart
              w={310} h={110} y0={95} y1={120}
              series={[
                { data: [97, 100, 101, 104, 102, 108, 110, 112.5], color: 'var(--ink)', dots: true, fill: true },
                { data: [98, 99, 100, 101, 102, 103, 104, 105], color: 'var(--muted)', dash: '3 3', thin: true },
              ]}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 2, fontFamily: 'var(--ff-mono)', fontSize: 9, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              <span>W1</span><span>W2</span><span>W3</span><span>W4</span><span>W5</span><span>W6</span><span>W7</span><span>Now</span>
            </div>
          </div>
        </div>

        {/* lifts grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
          {[
            { name: 'Bench', v: '62.5', d: '+2.5', vals: [55, 56, 58, 58, 60, 62.5] },
            { name: 'Deadlift', v: '135', d: '+10', vals: [120, 122, 125, 128, 132, 135] },
            { name: 'OHP', v: '38', d: '+1.5', vals: [35, 35, 36, 36, 37, 38] },
            { name: 'Pull-up', v: '12', d: '+3', vals: [8, 9, 10, 10, 11, 12] },
          ].map(l => (
            <div key={l.name} className="psh-card" style={{ padding: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div className="psh-eyebrow" style={{ fontSize: 9 }}>{l.name}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 3, marginTop: 4 }}>
                    <span className="psh-num" style={{ fontSize: 22, fontWeight: 400, letterSpacing: '-0.02em' }}>{l.v}</span>
                  </div>
                </div>
                <div style={{ fontSize: 9, color: 'var(--positive)', fontFamily: 'var(--ff-mono)', fontWeight: 500 }}>+{l.d}</div>
              </div>
              <div style={{ marginTop: 6 }}>
                <Spark vals={l.vals} w={120} h={26} color="var(--ink)" />
              </div>
            </div>
          ))}
        </div>

        {/* volume + fatigue */}
        <div className="psh-card" style={{ padding: 16, marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
            <div>
              <div className="psh-eyebrow">Volume · MEV / MAV / MRV</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Lower body, sets/неделю</div>
            </div>
            <Tag kind="positive">В зоне</Tag>
          </div>
          <BarChart h={70} data={[
            { l: 'W1', v: 12 }, { l: 'W2', v: 14 }, { l: 'W3', v: 16 },
            { l: 'W4', v: 18, dim: false }, { l: 'W5', v: 20 }, { l: 'W6', v: 22, dim: false },
          ]} accentIdx={5} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--ff-mono)' }}>
            <span>MEV · 12</span><span>MAV · 18</span><span>MRV · 24</span>
          </div>
        </div>

        {/* AI insight */}
        <div className="psh-card" style={{
          padding: 16, marginBottom: 100,
          background: 'var(--surface-2)',
          borderColor: 'color-mix(in oklch, var(--accent) 25%, var(--line))',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <div style={{ color: 'var(--accent)' }}>{React.cloneElement(I.spark, { size: 14 })}</div>
            <div className="psh-eyebrow" style={{ color: 'var(--accent)' }}>Шу + AI</div>
          </div>
          <div className="psh-display psh-italic" style={{ fontSize: 18, lineHeight: 1.25, color: 'var(--ink)' }}>
            «Squat растёт стабильно, но bench отстаёт. Добавим pause-bench 2×/нед со следующего блока?»
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
            <button className="psh-btn psh-btn-primary" style={{ padding: '8px 14px', fontSize: 12 }}>Согласна</button>
            <button className="psh-btn psh-btn-ghost" style={{ padding: '8px 14px', fontSize: 12 }}>Обсудить</button>
          </div>
        </div>
      </div>
      <ClientTabBar active="progress" />
    </>
  );
}

// ───────────────────────────── 4. WEEKLY CHECK-IN ─────────────────────────────
function ClientCheckIn() {
  const moods = [
    { e: '😣', l: 'плохо' },
    { e: '😕', l: 'так себе' },
    { e: '🙂', l: 'норм' },
    { e: '😊', l: 'хорошо' },
    { e: '🤩', l: 'огонь' },
  ];
  return (
    <>
      <div style={{ padding: '12px 24px 0' }}>
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <button style={{
              background: 'none', border: 'none', padding: 0,
              color: 'var(--muted)', display: 'flex', cursor: 'pointer',
            }}>{React.cloneElement(I.chevL, { size: 18 })}</button>
            <div className="psh-eyebrow">Weekly check-in</div>
          </div>
          <div className="psh-display" style={{ fontSize: 28, lineHeight: 1.1, marginTop: 6 }}>
            Как прошла<br />
            <span className="psh-italic">эта неделя?</span>
          </div>
        </div>

        {/* progress dots */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 18 }}>
          {[1, 1, 0, 0, 0].map((v, i) => (
            <div key={i} style={{
              flex: 1, height: 3, borderRadius: 2,
              background: v ? 'var(--ink)' : 'var(--line)',
            }} />
          ))}
        </div>

        <div className="psh-eyebrow" style={{ marginBottom: 12 }}>Вопрос 2 из 5</div>

        <div className="psh-display" style={{ fontSize: 22, lineHeight: 1.2, marginBottom: 22 }}>
          Как ты себя чувствовала в среднем за неделю?
        </div>

        {/* mood scale */}
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6, marginBottom: 24 }}>
          {moods.map((m, i) => (
            <div key={i} style={{
              flex: 1, padding: '12px 4px', borderRadius: 12,
              background: i === 3 ? 'var(--ink)' : 'var(--surface)',
              border: '1px solid', borderColor: i === 3 ? 'var(--ink)' : 'var(--line)',
              color: i === 3 ? 'var(--bg)' : 'var(--ink)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
              cursor: 'pointer',
            }}>
              <div style={{ fontSize: 24, filter: i === 3 ? 'none' : 'grayscale(0.3)' }}>{m.e}</div>
              <div style={{ fontSize: 9, fontFamily: 'var(--ff-mono)', textTransform: 'uppercase', letterSpacing: '0.06em', opacity: i === 3 ? 1 : 0.6 }}>{m.l}</div>
            </div>
          ))}
        </div>

        {/* details */}
        <div className="psh-eyebrow" style={{ marginBottom: 10 }}>Что повлияло? (необязательно)</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 22 }}>
          {[
            { l: 'Сон', sel: true }, { l: 'Стресс работа' }, { l: 'Питание', sel: true },
            { l: 'Болезнь' }, { l: 'Цикл' }, { l: 'Путешествие' }, { l: 'Соц. жизнь' }, { l: 'Алкоголь' },
          ].map((t, i) => (
            <div key={i} style={{
              padding: '8px 14px', borderRadius: 999,
              background: t.sel ? 'var(--ink)' : 'var(--surface)',
              color: t.sel ? 'var(--bg)' : 'var(--ink)',
              border: '1px solid', borderColor: t.sel ? 'var(--ink)' : 'var(--line)',
              fontSize: 12, cursor: 'pointer',
            }}>{t.l}</div>
          ))}
        </div>

        {/* note */}
        <div className="psh-eyebrow" style={{ marginBottom: 8 }}>Что сказать Шу</div>
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--line)',
          borderRadius: 12, padding: 14, minHeight: 80, marginBottom: 24,
          fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.45,
          fontFamily: 'var(--ff-display)',
        }}>
          <span className="psh-italic">Тяжёлый понедельник был лучшим за месяц! Чувствую, что squat готова двигать вперёд. На неделе ушла в гости — там не очень со сном...</span>
          <span style={{ display: 'inline-block', width: 1.5, height: 16, background: 'var(--accent)', marginLeft: 2, verticalAlign: -3 }} />
        </div>

        <button className="psh-btn psh-btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px 0', marginBottom: 100 }}>
          Дальше {React.cloneElement(I.arrow, { size: 14 })}
        </button>
      </div>
      <ClientTabBar active="coach" />
    </>
  );
}

// ───────────────────────────── 5. AI COACH chat ─────────────────────────────
function ClientCoach() {
  const msgs = [
    { from: 'coach', text: 'Доброе утро ✌️ Видел твой check-in. Молодец что отметила сон — это ключ.', t: '9:14' },
    { from: 'me', text: 'Спасибо! Squat вчера прям почувствовала.', t: '9:18' },
    { from: 'coach', text: 'Тогда меняю план: на пятницу добавляю +2.5кг и pause-bench как обсуждали. Норм?', t: '9:20' },
    { from: 'ai', text: 'Шу сейчас офлайн. Я — ассистент, могу ответить на вопросы по программе, технике или восстановлению.', t: '9:21' },
  ];
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      {/* header */}
      <div style={{
        padding: '14px 20px 12px', borderBottom: '1px solid var(--line)',
        display: 'flex', alignItems: 'center', gap: 12,
        background: 'var(--surface)',
      }}>
        <button style={{
          background: 'none', border: 'none', padding: 0,
          color: 'var(--muted)', display: 'flex', cursor: 'pointer',
        }}>{React.cloneElement(I.chevL, { size: 18 })}</button>
        <Avatar name="Pasha Shu" color="oklch(0.45 0.05 30)" size={36} />
        <div style={{ flex: 1 }}>
          <div className="psh-display" style={{ fontSize: 16, lineHeight: 1.1 }}>Шу</div>
          <div style={{ fontSize: 11, color: 'var(--positive)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
            <span style={{ width: 6, height: 6, borderRadius: 3, background: 'var(--positive)' }} />
            <span style={{ fontFamily: 'var(--ff-mono)', textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: 9 }}>В сети</span>
          </div>
        </div>
        <div style={{ color: 'var(--muted)' }}>{React.cloneElement(I.video, { size: 18 })}</div>
      </div>

      {/* messages */}
      <div style={{ flex: 1, overflow: 'auto', padding: '16px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: 9, color: 'var(--subtle)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Сегодня · 9:14</span>
        </div>
        {msgs.map((m, i) => {
          const mine = m.from === 'me';
          const ai = m.from === 'ai';
          return (
            <div key={i} style={{
              display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start',
              marginBottom: 10,
            }}>
              {ai ? (
                <div className="psh-card" style={{
                  padding: 12, maxWidth: '85%',
                  background: 'var(--surface-2)',
                  borderColor: 'color-mix(in oklch, var(--accent) 30%, var(--line))',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6, color: 'var(--accent)' }}>
                    {React.cloneElement(I.spark, { size: 12 })}
                    <div className="psh-eyebrow" style={{ color: 'var(--accent)', fontSize: 9 }}>AI · ассистент</div>
                  </div>
                  <div style={{ fontSize: 13, lineHeight: 1.4, color: 'var(--ink)' }}>{m.text}</div>
                  <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
                    {['Что такое RPE?', 'Болит колено', 'Заменить упражнение'].map(s => (
                      <div key={s} style={{
                        fontSize: 11, padding: '6px 10px', border: '1px solid var(--line)',
                        borderRadius: 999, color: 'var(--ink)', background: 'var(--surface)',
                      }}>{s}</div>
                    ))}
                  </div>
                </div>
              ) : (
                <div style={{
                  padding: '10px 14px', borderRadius: 16,
                  borderBottomLeftRadius: !mine ? 4 : 16,
                  borderBottomRightRadius: mine ? 4 : 16,
                  background: mine ? 'var(--ink)' : 'var(--surface)',
                  color: mine ? 'var(--bg)' : 'var(--ink)',
                  border: mine ? 'none' : '1px solid var(--line)',
                  maxWidth: '80%',
                  fontSize: 13.5, lineHeight: 1.4,
                }}>
                  {m.text}
                  <div style={{
                    fontSize: 9, fontFamily: 'var(--ff-mono)', opacity: 0.5,
                    textAlign: 'right', marginTop: 4, letterSpacing: '0.04em',
                  }}>{m.t}</div>
                </div>
              )}
            </div>
          );
        })}

        {/* yes/no inline */}
        <div style={{ display: 'flex', gap: 8, marginTop: 8, marginLeft: 4 }}>
          <button className="psh-btn psh-btn-primary" style={{ padding: '8px 16px', fontSize: 12 }}>Да, погнали</button>
          <button className="psh-btn psh-btn-ghost" style={{ padding: '8px 16px', fontSize: 12 }}>Перенесём</button>
        </div>
      </div>

      {/* composer */}
      <div style={{
        padding: '10px 16px 22px',
        borderTop: '1px solid var(--line)',
        background: 'var(--surface)',
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <div style={{ color: 'var(--muted)', display: 'flex' }}>{React.cloneElement(I.plus, { size: 20 })}</div>
        <div style={{
          flex: 1, background: 'var(--bg)', borderRadius: 999,
          border: '1px solid var(--line)',
          padding: '10px 16px', fontSize: 13, color: 'var(--subtle)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <span>Сообщение Шу...</span>
          <span style={{ color: 'var(--accent)', display: 'flex' }}>{React.cloneElement(I.spark, { size: 14 })}</span>
        </div>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'var(--ink)', color: 'var(--bg)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{React.cloneElement(I.video, { size: 16 })}</div>
      </div>
    </div>
  );
}

// ───────────────────────────── 6. VIDEO FORM CHECK ─────────────────────────────
function ClientVideo() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#0e0c08' }}>
      {/* video area */}
      <div style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
        {/* fake video */}
        <div style={{ position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 50% 60%, #2a2520, #0e0c08 70%)',
          backgroundImage: 'repeating-linear-gradient(135deg, transparent 0 8px, rgba(255,255,255,0.025) 8px 9px), radial-gradient(ellipse at 50% 60%, #2a2520, #0e0c08 70%)',
        }} />
        {/* silhouette body shape */}
        <svg viewBox="0 0 200 320" style={{ position: 'absolute', top: '8%', left: '50%', transform: 'translateX(-50%)', height: '78%' }}>
          <path d="M100 30 a16 16 0 110 32 a16 16 0 110-32 M80 70 q-5 35 -2 70 l-2 60 q3 40 -8 80 M120 70 q5 35 2 70 l2 60 q-3 40 8 80 M82 130 l-22 -10 M118 130 l22 -10" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
          {/* annotation lines */}
          <line x1="80" y1="200" x2="158" y2="200" stroke="oklch(0.72 0.14 35)" strokeWidth="2" strokeDasharray="3 3" />
          <line x1="80" y1="200" x2="80" y2="280" stroke="oklch(0.72 0.14 35)" strokeWidth="2" strokeDasharray="3 3" />
          <text x="98" y="195" fill="oklch(0.72 0.14 35)" fontSize="10" fontFamily="var(--ff-mono)">112°</text>
          {/* circle marker on knee */}
          <circle cx="80" cy="200" r="9" fill="none" stroke="oklch(0.72 0.14 35)" strokeWidth="1.8" />
          <circle cx="80" cy="200" r="3" fill="oklch(0.72 0.14 35)" />
        </svg>

        {/* top chrome */}
        <div style={{ position: 'absolute', top: 12, left: 12, right: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'white' }}>
          <button style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            {React.cloneElement(I.chevL, { size: 16 })}
          </button>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: 9, opacity: 0.6, textTransform: 'uppercase', letterSpacing: '0.08em' }}>SQUAT · SIDE</div>
            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: 12, marginTop: 2 }}>0:02 / 0:08 · 0.25×</div>
          </div>
          <button style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            {React.cloneElement(I.share, { size: 16 })}
          </button>
        </div>

        {/* tool palette */}
        <div style={{
          position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
          display: 'flex', flexDirection: 'column', gap: 6,
          background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(20px)',
          borderRadius: 999, padding: 6,
        }}>
          {[
            { i: I.edit, sel: false }, { i: I.target, sel: true },
            { i: I.dumbbell, sel: false }, { i: I.layers, sel: false },
          ].map((t, i) => (
            <div key={i} style={{
              width: 36, height: 36, borderRadius: '50%',
              background: t.sel ? 'oklch(0.72 0.14 35)' : 'transparent',
              color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{React.cloneElement(t.i, { size: 16 })}</div>
          ))}
        </div>

        {/* AI tag */}
        <div style={{
          position: 'absolute', right: 12, top: 80,
          background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(20px)',
          color: 'white', padding: '8px 12px', borderRadius: 10,
          fontSize: 11, fontFamily: 'var(--ff-mono)', textTransform: 'uppercase', letterSpacing: '0.06em',
          display: 'flex', alignItems: 'center', gap: 6,
          border: '1px solid rgba(255,255,255,0.15)',
        }}>
          <span style={{ color: 'oklch(0.72 0.14 35)', display: 'flex' }}>{React.cloneElement(I.spark, { size: 12 })}</span>
          AI · 8 SECONDS
        </div>

        {/* scrubber */}
        <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16 }}>
          <div style={{ height: 4, background: 'rgba(255,255,255,0.2)', borderRadius: 2, position: 'relative', marginBottom: 8 }}>
            <div style={{ position: 'absolute', left: 0, top: 0, height: 4, width: '28%', background: 'white', borderRadius: 2 }} />
            <div style={{ position: 'absolute', left: '28%', top: -4, width: 12, height: 12, borderRadius: 6, background: 'white', transform: 'translateX(-50%)' }} />
          </div>
        </div>
      </div>

      {/* bottom analysis sheet */}
      <div style={{
        background: 'var(--surface)', padding: '16px 20px 28px',
        borderTopLeftRadius: 24, borderTopRightRadius: 24,
        boxShadow: '0 -10px 30px rgba(0,0,0,0.3)',
        color: 'var(--ink)',
      }}>
        <div style={{
          width: 36, height: 4, background: 'var(--line-2)', borderRadius: 2,
          margin: '0 auto 12px',
        }} />
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 }}>
          <div>
            <div className="psh-eyebrow">Анализ техники</div>
            <div className="psh-display" style={{ fontSize: 20, marginTop: 2 }}>Back Squat · сторона</div>
          </div>
          <Tag kind="warning">2 NOTES</Tag>
        </div>

        {[
          { c: 'oklch(0.72 0.14 35)', title: 'Колено выходит за линию пятки', note: 'на глубине 112°, рекомендуется 100-105°' },
          { c: 'var(--muted)', title: 'Хорошая нейтральная спина', note: 'отличная стабильность всего сета' },
        ].map((n, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10, alignItems: 'flex-start' }}>
            <div style={{ width: 6, height: 6, borderRadius: 3, background: n.c, marginTop: 6, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{n.title}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 1 }}>{n.note}</div>
            </div>
          </div>
        ))}

        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <button className="psh-btn psh-btn-ghost" style={{ flex: 1, justifyContent: 'center', fontSize: 12 }}>
            {React.cloneElement(I.layers, { size: 14 })} Side-by-side
          </button>
          <button className="psh-btn psh-btn-primary" style={{ flex: 1, justifyContent: 'center', fontSize: 12 }}>
            {React.cloneElement(I.share, { size: 14 })} Отправить Шу
          </button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  ClientFrame, ClientTabBar,
  ClientToday, ClientWorkout, ClientProgress, ClientCheckIn, ClientCoach, ClientVideo,
});
