// trainer-screens.jsx — Desktop screens for the coach-facing app

function TrainerFrame({ url, children, dark, width = 1200, height = 760 }) {
  return (
    <ChromeWindow
      width={width} height={height}
      url={url || 'app.pashashu.trainer'}
      tabs={[
        { title: 'Pasha Shu · Coach Studio', active: true },
        { title: 'Анна Орлова · план' },
        { title: '+ New' },
      ]}
      activeIndex={0}
    >
      <div className="psh" style={{
        width: '100%', height: '100%', overflow: 'hidden',
        background: 'var(--bg)', display: 'flex',
      }}>
        {children}
      </div>
    </ChromeWindow>
  );
}

// Side navigation rail for coach studio
function CoachRail({ active = 'roster' }) {
  const items = [
    { id: 'roster', label: 'Команда', icon: I.users, route: '/trainer/roster' },
    { id: 'programs', label: 'Программы', icon: I.layers, route: '/trainer/programs' },
    { id: 'inbox', label: 'Inbox', icon: I.msg, badge: 3, route: '/trainer/inbox' },
    { id: 'video', label: 'Видео', icon: I.video, route: '/trainer/video' },
    { id: 'market', label: 'Marketplace', icon: I.share, route: '/trainer/market' },
    { id: 'lab', label: 'Лаб.', icon: I.spark, route: '/trainer/lab' },
  ];
  const nav = (route) => { if (route) window.location.hash = '#' + route; };
  return (
    <div className="coach-rail" style={{
      width: 220, flexShrink: 0,
      borderRight: '1px solid var(--line)',
      background: 'var(--surface)',
      display: 'flex', flexDirection: 'column',
      padding: '20px 14px',
    }}>
      {/* brand */}
      <div style={{ padding: '0 6px 18px', marginBottom: 18, borderBottom: '1px solid var(--line)' }}>
        <div className="psh-eyebrow">Coach Studio</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 6,
            background: 'var(--ink)', color: 'var(--bg)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--ff-display)', fontSize: 16, fontStyle: 'italic',
            letterSpacing: '-0.02em',
          }}>p̆</div>
          <div>
            <div className="psh-display" style={{ fontSize: 16, lineHeight: 1.1 }}>Pasha Shu</div>
            <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--ff-mono)', letterSpacing: '0.04em' }}>v 2.4 · pro</div>
          </div>
        </div>
      </div>

      {items.map(i => (
        <div key={i.id} onClick={() => nav(i.route)} style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '9px 10px', borderRadius: 8,
          background: active === i.id ? 'var(--bg-2)' : 'transparent',
          color: active === i.id ? 'var(--ink)' : 'var(--muted)',
          fontSize: 13, fontWeight: active === i.id ? 500 : 400,
          marginBottom: 2, cursor: 'pointer',
        }}>
          <span style={{ display: 'flex' }}>{React.cloneElement(i.icon, { size: 16 })}</span>
          <span style={{ flex: 1 }}>{i.label}</span>
          {i.badge && (
            <span style={{
              fontSize: 10, padding: '1px 6px', borderRadius: 999,
              background: 'var(--accent)', color: 'white',
              fontFamily: 'var(--ff-mono)', fontWeight: 500,
            }}>{i.badge}</span>
          )}
        </div>
      ))}

      <div style={{ flex: 1 }} />

      {/* AI nudge */}
      <div style={{
        background: 'var(--surface-2)', borderRadius: 10, padding: 12,
        border: '1px solid var(--line)', marginBottom: 8,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--accent)' }}>
          {React.cloneElement(I.spark, { size: 12 })}
          <div className="psh-eyebrow" style={{ color: 'var(--accent)', fontSize: 9 }}>AI · сегодня</div>
        </div>
        <div style={{ fontSize: 11.5, lineHeight: 1.35, color: 'var(--ink)', marginTop: 6 }}>
          3 атлета в зоне риска. Просмотреть?
        </div>
      </div>

      {/* user */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 4px' }}>
        <Avatar name="Pasha Shu" color="oklch(0.40 0.06 30)" size={28} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink)' }}>Pasha Shu</div>
          <div style={{ fontSize: 10, color: 'var(--muted)' }}>32 клиента · 8 программ</div>
        </div>
      </div>
    </div>
  );
}

// ───────────────────────────── 1. ROSTER ─────────────────────────────
function TrainerRoster() {
  const headerStats = [
    { l: 'Активных', v: '32', d: '+2 эта нед' },
    { l: 'Adherence ⌀', v: '86%', d: '+4% за месяц' },
    { l: 'В зоне риска', v: '3', d: 'требуют контакта', danger: true },
    { l: 'PR на неделе', v: '11', d: '7 атлетов' },
  ];
  return (
    <>
      <CoachRail active="roster" />
      <div style={{ flex: 1, overflow: 'auto', padding: '24px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <div className="psh-eyebrow">Команда · Среда 14 мая</div>
            <div className="psh-display" style={{ fontSize: 36, lineHeight: 1.05, marginTop: 4 }}>
              Сегодня тренируется <span className="psh-italic">19</span> человек.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="psh-btn psh-btn-ghost" style={{ fontSize: 12 }}>
              {React.cloneElement(I.filter, { size: 14 })} Фильтр
            </button>
            <button className="psh-btn psh-btn-primary" style={{ fontSize: 12 }}>
              {React.cloneElement(I.plus, { size: 14 })} Пригласить
            </button>
          </div>
        </div>

        {/* KPI strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
          {headerStats.map(s => (
            <div key={s.l} className="psh-card" style={{ padding: 16 }}>
              <div className="psh-eyebrow">{s.l}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
                <span className="psh-num" style={{ fontSize: 30, fontWeight: 300, letterSpacing: '-0.03em', color: s.danger ? 'var(--danger)' : 'var(--ink)' }}>{s.v}</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{s.d}</div>
            </div>
          ))}
        </div>

        {/* tabs */}
        <div style={{ display: 'flex', gap: 18, borderBottom: '1px solid var(--line)', marginBottom: 0, alignItems: 'baseline' }}>
          {[
            { l: 'Все · 32', sel: true },
            { l: 'В зоне риска · 3' },
            { l: 'PR на неделе · 7' },
            { l: 'Новые · 4' },
            { l: 'Архив' },
          ].map((t, i) => (
            <div key={i} style={{
              padding: '8px 0', fontSize: 13, fontWeight: t.sel ? 500 : 400,
              color: t.sel ? 'var(--ink)' : 'var(--muted)',
              borderBottom: t.sel ? '2px solid var(--ink)' : '2px solid transparent',
              marginBottom: -1, cursor: 'pointer',
            }}>{t.l}</div>
          ))}
          <div style={{ flex: 1 }} />
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            border: '1px solid var(--line)', borderRadius: 8,
            padding: '6px 10px', background: 'var(--surface)',
            color: 'var(--muted)', fontSize: 12, marginBottom: 6,
          }}>
            {React.cloneElement(I.search, { size: 14 })}
            <span>Найти атлета...</span>
          </div>
        </div>

        {/* table */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderTop: 'none' }}>
          {/* header row */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '2.2fr 1.3fr 1fr 1.2fr 1fr 1fr 80px',
            padding: '10px 16px',
            borderBottom: '1px solid var(--line)',
            background: 'var(--surface-2)',
            fontFamily: 'var(--ff-mono)', fontSize: 9.5, textTransform: 'uppercase',
            letterSpacing: '0.08em', color: 'var(--muted)', alignItems: 'center', gap: 12,
          }}>
            <div>Атлет</div>
            <div>Программа</div>
            <div>Adherence ↓</div>
            <div>Готовность · Усталость</div>
            <div>Настроение</div>
            <div>Последняя сессия</div>
            <div></div>
          </div>

          {ATHLETES.map((a, i) => (
            <div key={a.id} style={{
              display: 'grid',
              gridTemplateColumns: '2.2fr 1.3fr 1fr 1.2fr 1fr 1fr 80px',
              padding: '14px 16px',
              borderBottom: i === ATHLETES.length - 1 ? 'none' : '1px solid var(--line)',
              alignItems: 'center', gap: 12,
              background: a.flag === 'risk' || a.flag === 'churn'
                ? 'color-mix(in oklch, var(--danger-soft) 50%, transparent)'
                : 'transparent',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Avatar name={a.name} color={`oklch(0.65 0.10 ${a.hue})`} size={32} />
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--ink)' }}>{a.name}</div>
                  <div style={{ fontSize: 10.5, color: 'var(--muted)', fontFamily: 'var(--ff-mono)' }}>
                    {a.flag === 'streak' && <span style={{ color: 'var(--accent)', marginRight: 6 }}>● STREAK 31</span>}
                    {a.flag === 'churn' && <span style={{ color: 'var(--danger)', marginRight: 6 }}>● CHURN RISK</span>}
                    {a.flag === 'risk' && <span style={{ color: 'var(--danger)', marginRight: 6 }}>● ATTENTION</span>}
                  </div>
                </div>
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-2)' }}>{a.tag}</div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{
                    flex: 1, height: 4, background: 'var(--line)', borderRadius: 2, overflow: 'hidden',
                  }}>
                    <div style={{
                      width: `${a.adherence}%`, height: '100%',
                      background: a.adherence < 70 ? 'var(--danger)' : (a.adherence < 90 ? 'var(--warning)' : 'var(--positive)'),
                    }} />
                  </div>
                  <span className="psh-num" style={{ fontSize: 12, color: 'var(--ink)' }}>{a.adherence}%</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="psh-num" style={{ fontSize: 14, color: 'var(--ink)' }}>{a.readiness}</span>
                <Tag kind={a.fatigue === 'High' ? 'danger' : (a.fatigue === 'Moderate' ? 'warning' : 'positive')}>
                  {a.fatigue}
                </Tag>
              </div>
              <div style={{ display: 'flex', gap: 2 }}>
                {[1, 2, 3, 4, 5].map(n => (
                  <div key={n} style={{
                    width: 8, height: 8, borderRadius: 999,
                    background: n <= a.mood ? 'var(--ink)' : 'var(--line)',
                  }} />
                ))}
              </div>
              <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--ff-mono)' }}>{a.last}</div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 4 }}>
                <div style={{ color: 'var(--muted)' }}>{React.cloneElement(I.msg, { size: 14 })}</div>
                <div style={{ color: 'var(--muted)' }}>{React.cloneElement(I.more, { size: 14 })}</div>
              </div>
            </div>
          ))}
        </div>

        {/* AI footer */}
        <div className="psh-card" style={{
          marginTop: 18, padding: 16,
          display: 'flex', alignItems: 'center', gap: 14,
          background: 'var(--surface-2)',
          borderColor: 'color-mix(in oklch, var(--accent) 25%, var(--line))',
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: 'var(--accent-soft)', color: 'var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>{React.cloneElement(I.spark, { size: 18 })}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>Maya и Юра не выходили на связь 3+ дня</div>
            <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>Smart adherence заметил снижение активности. Хочешь отправить персональные сообщения?</div>
          </div>
          <button className="psh-btn psh-btn-ghost" style={{ fontSize: 12 }}>Скрыть</button>
          <button className="psh-btn psh-btn-primary" style={{ fontSize: 12 }}>
            {React.cloneElement(I.spark, { size: 12 })} Сгенерировать
          </button>
        </div>
      </div>
    </>
  );
}

// ───────────────────────────── 2. ATHLETE deep-dive ─────────────────────────────
function TrainerAthlete() {
  return (
    <>
      <CoachRail active="roster" />
      <div style={{ flex: 1, overflow: 'auto' }}>
        {/* breadcrumb header */}
        <div style={{ padding: '18px 28px 0' }}>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: 10.5, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: 6 }}>
            Команда {React.cloneElement(I.chev, { size: 10 })} Анна Орлова
          </div>
        </div>

        {/* hero */}
        <div style={{ padding: '14px 28px 24px', borderBottom: '1px solid var(--line)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 18 }}>
            <Avatar name="Анна Орлова" color="oklch(0.65 0.10 30)" size={64} />
            <div style={{ flex: 1 }}>
              <div className="psh-display" style={{ fontSize: 32, lineHeight: 1 }}>Анна Орлова</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 6, fontSize: 12, color: 'var(--muted)' }}>
                <span>Hypertrophy · Block 2</span>
                <span style={{ width: 3, height: 3, background: 'var(--subtle)', borderRadius: 2 }} />
                <span>W4 / 6</span>
                <span style={{ width: 3, height: 3, background: 'var(--subtle)', borderRadius: 2 }} />
                <span>с тобой 14 месяцев</span>
                <span style={{ width: 3, height: 3, background: 'var(--subtle)', borderRadius: 2 }} />
                <Tag kind="positive">Optimal</Tag>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="psh-btn psh-btn-ghost" style={{ fontSize: 12 }}>{React.cloneElement(I.msg, { size: 14 })} Написать</button>
              <button className="psh-btn psh-btn-ghost" style={{ fontSize: 12 }}>{React.cloneElement(I.calendar, { size: 14 })} План</button>
              <button className="psh-btn psh-btn-primary" style={{ fontSize: 12 }}>{React.cloneElement(I.spark, { size: 14 })} AI-обзор</button>
            </div>
          </div>

          {/* mini KPIs inline */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 1, marginTop: 18, background: 'var(--line)', border: '1px solid var(--line)', borderRadius: 10, overflow: 'hidden' }}>
            {[
              { l: 'Adherence · 6w', v: '92%', s: [88, 90, 85, 95, 92, 92] },
              { l: 'Готовность', v: '88', s: [60, 65, 70, 78, 82, 88] },
              { l: 'Volume / нед', v: '22', sub: 'sets, lower', s: [12, 14, 16, 18, 20, 22] },
              { l: 'PR за блок', v: '4' },
              { l: 'Mood ⌀', v: '4.2', sub: '5-бал.' },
            ].map((k, i) => (
              <div key={i} style={{ background: 'var(--surface)', padding: 14 }}>
                <div className="psh-eyebrow" style={{ fontSize: 9 }}>{k.l}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 4 }}>
                  <span className="psh-num" style={{ fontSize: 22, fontWeight: 400, letterSpacing: '-0.02em' }}>{k.v}</span>
                  {k.s && <Spark vals={k.s} w={50} h={20} color="var(--ink)" />}
                </div>
                {k.sub && <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 1 }}>{k.sub}</div>}
              </div>
            ))}
          </div>
        </div>

        {/* main grid */}
        <div style={{ padding: 24, display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
          {/* left col */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* 1RM strength chart */}
            <div className="psh-card" style={{ padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
                <div>
                  <div className="psh-eyebrow">Силовая аналитика · est. 1RM</div>
                  <div className="psh-display" style={{ fontSize: 20, marginTop: 2 }}>Big 4 trajectory</div>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  {[
                    { l: 'Squat', c: 'var(--ink)', sel: true },
                    { l: 'Bench', c: 'var(--accent)', sel: true },
                    { l: 'DL', c: 'var(--info)', sel: true },
                    { l: 'OHP', c: 'var(--muted)', sel: false },
                  ].map(s => (
                    <div key={s.l} style={{
                      display: 'flex', alignItems: 'center', gap: 4,
                      padding: '4px 8px', borderRadius: 6,
                      border: '1px solid var(--line)',
                      opacity: s.sel ? 1 : 0.4,
                      fontSize: 11, color: 'var(--ink)',
                    }}>
                      <span style={{ width: 8, height: 8, borderRadius: 4, background: s.c }} />
                      {s.l}
                    </div>
                  ))}
                </div>
              </div>
              <LineChart
                w={620} h={220} y0={40} y1={150}
                series={[
                  { data: [97, 100, 101, 104, 102, 108, 110, 112.5], color: 'var(--ink)', dots: true, fill: true },
                  { data: [58, 58, 60, 60, 61, 62, 62, 62.5], color: 'var(--accent)', thin: true },
                  { data: [120, 122, 125, 128, 130, 132, 134, 135], color: 'var(--info)', thin: true },
                ]}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, paddingLeft: 28, paddingRight: 8, fontFamily: 'var(--ff-mono)', fontSize: 9, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                <span>Block 1·W1</span><span>W2</span><span>W3</span><span>Block 2·W1</span><span>W2</span><span>W3</span><span>W4</span><span>Now</span>
              </div>
            </div>

            {/* training calendar / heatmap */}
            <div className="psh-card" style={{ padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
                <div>
                  <div className="psh-eyebrow">Adherence heatmap</div>
                  <div className="psh-display" style={{ fontSize: 20, marginTop: 2 }}>Последние 12 недель</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--ff-mono)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  <span>—</span>
                  {[0, 0.3, 0.6, 0.9].map((o, i) => (
                    <div key={i} style={{ width: 10, height: 10, background: `color-mix(in oklch, var(--ink) ${o * 100}%, var(--line))`, borderRadius: 2 }} />
                  ))}
                  <span>+</span>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 4 }}>
                {Array.from({ length: 12 * 7 }).map((_, i) => {
                  const week = Math.floor(i / 7);
                  const seed = (week * 7 + i) % 13;
                  const off = (i % 7 === 5 || i % 7 === 6) && seed % 2;
                  const intensity = off ? 0 : ((seed * 137) % 90 + 10) / 100;
                  return (
                    <div key={i} style={{
                      aspectRatio: '1', borderRadius: 2,
                      background: off
                        ? 'var(--line)'
                        : `color-mix(in oklch, var(--ink) ${intensity * 100}%, var(--bg-2))`,
                    }} />
                  );
                })}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontFamily: 'var(--ff-mono)', fontSize: 9, color: 'var(--muted)', textTransform: 'uppercase' }}>
                <span>Feb</span><span>Mar</span><span>Apr</span><span>May</span>
              </div>
            </div>
          </div>

          {/* right col */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* AI insight */}
            <div className="psh-card" style={{ padding: 18, background: 'var(--surface-2)', borderColor: 'color-mix(in oklch, var(--accent) 25%, var(--line))' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <div style={{ color: 'var(--accent)' }}>{React.cloneElement(I.spark, { size: 14 })}</div>
                <div className="psh-eyebrow" style={{ color: 'var(--accent)' }}>AI insights · 3 шт.</div>
              </div>
              {[
                { i: I.trend, c: 'var(--positive)', t: 'Squat trajectory выше плана на 6%', s: 'Можно повышать loading на следующем блоке' },
                { i: I.bolt, c: 'var(--warning)', t: 'Bench отстаёт от curve', s: 'Низкая частота — 1×/нед. Предлагаю 2×' },
                { i: I.heart, c: 'var(--info)', t: 'Mood vs adherence — позитивная корреляция', s: 'Дни после check-in: +12% выполнения' },
              ].map((n, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 10, padding: '10px 0',
                  borderTop: i ? '1px solid var(--line)' : 'none',
                }}>
                  <div style={{ color: n.c, marginTop: 1, flexShrink: 0 }}>{React.cloneElement(n.i, { size: 14 })}</div>
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--ink)' }}>{n.t}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{n.s}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* check-in */}
            <div className="psh-card" style={{ padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 8 }}>
                <div className="psh-eyebrow">Последний check-in</div>
                <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--ff-mono)' }}>2 дня назад</div>
              </div>
              <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
                {['😣', '😕', '🙂', '😊', '🤩'].map((e, i) => (
                  <div key={i} style={{
                    width: 28, height: 28, fontSize: 18,
                    filter: i === 3 ? 'none' : 'grayscale(0.7)', opacity: i === 3 ? 1 : 0.4,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>{e}</div>
                ))}
              </div>
              <div className="psh-display psh-italic" style={{
                fontSize: 16, lineHeight: 1.35, color: 'var(--ink-2)',
                padding: 12, background: 'var(--bg-2)', borderRadius: 8,
                marginBottom: 10,
              }}>
                «Тяжёлый понедельник был лучшим за месяц! Чувствую, что squat готова двигать вперёд...»
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {['+ Сон', '+ Питание', '− Поездка'].map(t => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </div>

            {/* recovery */}
            <div className="psh-card" style={{ padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 10 }}>
                <div>
                  <div className="psh-eyebrow">Recovery · 7 дней</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>Whoop · Apple Health</div>
                </div>
              </div>
              {[
                { l: 'Сон ⌀', v: '7ч 18м', s: '+22 мин', pos: true, vals: [6.2, 7.1, 7.5, 6.8, 7.2, 7.6, 7.3] },
                { l: 'HRV ⌀', v: '68 ms', s: '+4', pos: true, vals: [58, 62, 65, 60, 68, 70, 68] },
                { l: 'RHR ⌀', v: '55 bpm', s: '−2', pos: true, vals: [60, 58, 57, 56, 55, 55, 55] },
              ].map(r => (
                <div key={r.l} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderTop: '1px solid var(--line)' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>{r.l}</div>
                    <div className="psh-num" style={{ fontSize: 16, color: 'var(--ink)' }}>{r.v}</div>
                  </div>
                  <Spark vals={r.vals} w={70} h={22} color={r.pos ? 'var(--positive)' : 'var(--danger)'} />
                  <div style={{ width: 36, textAlign: 'right', fontFamily: 'var(--ff-mono)', fontSize: 11, color: r.pos ? 'var(--positive)' : 'var(--danger)' }}>{r.s}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ───────────────────────────── 3. PROGRAMMING BUILDER ─────────────────────────────
function TrainerBuilder() {
  // 4 blocks × 4 weeks × 3 sessions
  const blocks = [
    { name: 'Accumulation', color: 'var(--info)', weeks: 4, intensity: [0.6, 0.65, 0.7, 0.75] },
    { name: 'Intensification', color: 'var(--accent)', weeks: 3, intensity: [0.78, 0.83, 0.88] },
    { name: 'Realization', color: 'var(--ink)', weeks: 2, intensity: [0.92, 0.97] },
    { name: 'Deload', color: 'var(--muted)', weeks: 1, intensity: [0.5] },
  ];
  return (
    <>
      <CoachRail active="programs" />
      <div style={{ flex: 1, overflow: 'auto', padding: '20px 28px' }}>
        {/* breadcrumb */}
        <div style={{ fontFamily: 'var(--ff-mono)', fontSize: 10.5, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          Программы {React.cloneElement(I.chev, { size: 10 })} Шаблоны {React.cloneElement(I.chev, { size: 10 })} <span style={{ color: 'var(--ink)' }}>Hypertrophy 10W · v2</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 18 }}>
          <div>
            <div className="psh-display" style={{ fontSize: 30, lineHeight: 1.05 }}>
              Hypertrophy <span className="psh-italic">10-Week</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
              <Tag kind="ink">PERIODIZED</Tag>
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>4 блока · 10 недель · 3 сессии/нед</span>
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>· назначено 12 атлетам</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="psh-btn psh-btn-ghost" style={{ fontSize: 12 }}>{React.cloneElement(I.copy, { size: 14 })} Дубликат</button>
            <button className="psh-btn psh-btn-ghost" style={{ fontSize: 12 }}>{React.cloneElement(I.share, { size: 14 })} В marketplace</button>
            <button className="psh-btn psh-btn-primary" style={{ fontSize: 12 }}>{React.cloneElement(I.users, { size: 14 })} Назначить</button>
          </div>
        </div>

        {/* Timeline header */}
        <div className="psh-card" style={{ padding: 18, marginBottom: 16 }}>
          <div className="psh-eyebrow" style={{ marginBottom: 10 }}>Периодизация · загрузка</div>
          <div style={{ display: 'flex', gap: 4, height: 80, alignItems: 'flex-end', marginBottom: 6 }}>
            {blocks.map((b, bi) => b.intensity.map((iv, wi) => (
              <div key={bi + '-' + wi} style={{
                flex: 1, height: `${iv * 100}%`,
                background: b.color, opacity: 0.85,
                borderRadius: 2,
                borderBottom: bi === 0 && wi === 0 ? 'none' : 'none',
              }} title={`${b.name} W${wi + 1} · ${Math.round(iv * 100)}%`} />
            )))}
          </div>
          <div style={{ display: 'flex', gap: 4, marginBottom: 6 }}>
            {blocks.map((b, bi) => (
              <div key={bi} style={{
                flex: b.intensity.length,
                fontFamily: 'var(--ff-mono)', fontSize: 10,
                textTransform: 'uppercase', letterSpacing: '0.06em',
                color: 'var(--muted)', textAlign: 'center',
                borderTop: `2px solid ${b.color}`, paddingTop: 6,
              }}>
                {b.name} · {b.weeks}W
              </div>
            ))}
          </div>
        </div>

        {/* Week / day grid */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 }}>
          <div>
            <div className="psh-eyebrow">Block 2 · Intensification</div>
            <div className="psh-display" style={{ fontSize: 22, marginTop: 2 }}>Week 4 · текущая</div>
          </div>
          <div style={{ display: 'flex', gap: 4, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 8, padding: 2 }}>
            {['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'].map((w, i) => (
              <div key={w} style={{
                padding: '6px 10px', borderRadius: 6,
                background: i === 3 ? 'var(--ink)' : 'transparent',
                color: i === 3 ? 'var(--bg)' : 'var(--ink)',
                fontSize: 11, fontFamily: 'var(--ff-mono)', fontWeight: 500,
                cursor: 'pointer',
              }}>{w}</div>
            ))}
          </div>
        </div>

        {/* grid of sessions */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {[
            {
              day: 'MON · D1', name: 'Lower · Push', exos: [
                { n: 'Back Squat', s: '4×6', l: '@ 80%' },
                { n: 'RDL', s: '3×8', l: '@ 70%' },
                { n: 'BSS', s: '3×10 e/s', l: 'DB' },
                { n: 'Leg Press', s: '3×12', l: '@ 65%' },
              ], cur: false,
            },
            {
              day: 'WED · D2', name: 'Upper · Push', exos: [
                { n: 'Bench Press', s: '4×6', l: '@ 80%' },
                { n: 'OHP', s: '3×8', l: '@ 72%' },
                { n: 'DB Row', s: '3×10', l: 'RPE 8' },
                { n: 'Lat Pulldown', s: '3×12', l: 'RPE 8' },
              ], cur: true,
            },
            {
              day: 'FRI · D3', name: 'Lower · Pull', exos: [
                { n: 'Deadlift', s: '3×3', l: '@ 85%' },
                { n: 'Front Squat', s: '3×6', l: '@ 70%' },
                { n: 'Hip Thrust', s: '3×8', l: 'RPE 8' },
                { n: 'Calf', s: '4×15', l: 'RPE 9' },
              ], cur: false,
            },
          ].map((d, i) => (
            <div key={i} className="psh-card" style={{
              padding: 0, overflow: 'hidden',
              borderColor: d.cur ? 'var(--ink)' : 'var(--line)',
              boxShadow: d.cur ? '0 0 0 1px var(--ink)' : 'none',
            }}>
              <div style={{
                padding: '12px 14px',
                borderBottom: '1px solid var(--line)',
                background: d.cur ? 'var(--ink)' : 'var(--surface-2)',
                color: d.cur ? 'var(--bg)' : 'var(--ink)',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <div>
                  <div style={{ fontFamily: 'var(--ff-mono)', fontSize: 9.5, opacity: 0.7, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{d.day}</div>
                  <div style={{ fontSize: 14, fontWeight: 500, marginTop: 2 }}>{d.name}</div>
                </div>
                <div style={{ opacity: 0.6 }}>{React.cloneElement(I.more, { size: 14 })}</div>
              </div>
              <div style={{ padding: '6px 0' }}>
                {d.exos.map((e, j) => (
                  <div key={j} style={{
                    display: 'grid', gridTemplateColumns: '20px 1fr auto auto',
                    alignItems: 'center', gap: 10, padding: '8px 14px',
                    borderTop: j ? '1px solid var(--line)' : 'none',
                  }}>
                    <div style={{ fontFamily: 'var(--ff-mono)', fontSize: 10, color: 'var(--subtle)' }}>{String.fromCharCode(65 + j)}</div>
                    <div style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--ink)' }}>{e.n}</div>
                    <div style={{ fontFamily: 'var(--ff-mono)', fontSize: 11, color: 'var(--ink)' }}>{e.s}</div>
                    <div style={{ fontFamily: 'var(--ff-mono)', fontSize: 10, color: 'var(--muted)', minWidth: 50, textAlign: 'right' }}>{e.l}</div>
                  </div>
                ))}
              </div>
              <div style={{
                padding: '10px 14px',
                borderTop: '1px solid var(--line)',
                fontFamily: 'var(--ff-mono)', fontSize: 10,
                color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}>
                <span>~ 60 мин · 18 sets</span>
                <span style={{ color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  {React.cloneElement(I.plus, { size: 12 })} упр.
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* AI suggest bar */}
        <div className="psh-card" style={{
          marginTop: 16, padding: 14,
          background: 'var(--surface-2)',
          borderColor: 'color-mix(in oklch, var(--accent) 25%, var(--line))',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{ color: 'var(--accent)', display: 'flex' }}>{React.cloneElement(I.spark, { size: 16 })}</div>
          <div style={{ flex: 1, fontSize: 12.5, color: 'var(--ink)' }}>
            <strong>AI auto-progression:</strong> На W4 для Анны рекомендуется +2.5кг к Back Squat (RPE стабильно 7) и pause-bench 2×/нед.
          </div>
          <button className="psh-btn psh-btn-ghost" style={{ fontSize: 11, padding: '6px 12px' }}>Не сейчас</button>
          <button className="psh-btn psh-btn-primary" style={{ fontSize: 11, padding: '6px 12px' }}>Применить</button>
        </div>
      </div>
    </>
  );
}

// ───────────────────────────── 4. VIDEO REVIEW ─────────────────────────────
function TrainerVideo() {
  return (
    <>
      <CoachRail active="video" />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* top bar */}
        <div style={{
          padding: '14px 24px', borderBottom: '1px solid var(--line)',
          display: 'flex', alignItems: 'center', gap: 14,
          background: 'var(--surface)',
        }}>
          <div style={{ color: 'var(--muted)' }}>{React.cloneElement(I.chevL, { size: 16 })}</div>
          <Avatar name="Анна Орлова" color="oklch(0.65 0.10 30)" size={32} />
          <div>
            <div style={{ fontSize: 13, fontWeight: 500 }}>Анна Орлова · Back Squat @ 105kg</div>
            <div style={{ fontSize: 11, color: 'var(--muted)' }}>отправлено 14 мая · вид сбоку · set 3</div>
          </div>
          <div style={{ flex: 1 }} />
          <Tag kind="warning">2 NOTES</Tag>
          <button className="psh-btn psh-btn-ghost" style={{ fontSize: 12 }}>{React.cloneElement(I.layers, { size: 14 })} Side-by-side с эталоном</button>
          <button className="psh-btn psh-btn-primary" style={{ fontSize: 12 }}>{React.cloneElement(I.share, { size: 14 })} Отправить Анне</button>
        </div>

        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 320px', overflow: 'hidden' }}>
          {/* main canvas */}
          <div style={{
            background: '#0e0c08', position: 'relative', overflow: 'hidden',
            display: 'flex', flexDirection: 'column',
          }}>
            <div style={{ flex: 1, position: 'relative' }}>
              {/* fake video */}
              <div style={{ position: 'absolute', inset: 0,
                background: 'radial-gradient(ellipse at 50% 55%, #2a2520, #0e0c08 70%)',
                backgroundImage: 'repeating-linear-gradient(135deg, transparent 0 10px, rgba(255,255,255,0.025) 10px 11px), radial-gradient(ellipse at 50% 55%, #2a2520, #0e0c08 70%)',
              }} />

              {/* skeleton + annotations */}
              <svg viewBox="0 0 480 360" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
                {/* athlete silhouette */}
                <g transform="translate(240, 50)">
                  <circle cx="0" cy="20" r="18" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
                  <path d="M-20 50 q-6 50 -3 100 l-3 90 q4 50 -10 100 M20 50 q6 50 3 100 l3 90 q-4 50 10 100 M-22 130 l-30 -14 M22 130 l30 -14" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
                </g>

                {/* annotation: angle on knee */}
                <g stroke="oklch(0.72 0.14 35)" fill="none" strokeWidth="2">
                  <line x1="220" y1="225" x2="320" y2="225" strokeDasharray="4 4" />
                  <line x1="220" y1="225" x2="220" y2="310" strokeDasharray="4 4" />
                  <path d="M232 225 a14 14 0 0 0 -14 -14" />
                  <circle cx="220" cy="225" r="9" />
                  <circle cx="220" cy="225" r="3" fill="oklch(0.72 0.14 35)" />
                </g>
                <text x="245" y="220" fill="oklch(0.85 0.10 40)" fontSize="13" fontFamily="var(--ff-mono)">112°</text>

                {/* annotation: bar path */}
                <g stroke="rgba(74, 222, 128, 0.8)" fill="none" strokeWidth="1.5">
                  <path d="M240 70 Q236 200 244 320 Q252 200 240 70" strokeDasharray="3 3" />
                  <circle cx="240" cy="320" r="4" fill="rgba(74, 222, 128, 0.9)" />
                </g>
                <text x="262" y="195" fill="rgba(160, 240, 195, 0.9)" fontSize="11" fontFamily="var(--ff-mono)">bar path · drift 8mm</text>

                {/* annotation: torso angle */}
                <g stroke="rgba(96, 165, 250, 0.7)" fill="none" strokeWidth="1.5" strokeDasharray="3 3">
                  <line x1="240" y1="80" x2="290" y2="160" />
                </g>
                <text x="295" y="130" fill="rgba(150, 200, 255, 0.9)" fontSize="11" fontFamily="var(--ff-mono)">torso 42°</text>
              </svg>

              {/* viewer chrome */}
              <div style={{
                position: 'absolute', top: 14, left: 14, color: 'white',
                display: 'flex', gap: 6,
              }}>
                <Tag style={{ background: 'rgba(0,0,0,0.5)', color: 'white', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)' }}>SLOW 0.25×</Tag>
                <Tag style={{ background: 'rgba(0,0,0,0.5)', color: 'white', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)' }}>FRAME 18/72</Tag>
              </div>

              <div style={{
                position: 'absolute', top: 14, right: 14,
                background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: 'white', padding: '8px 12px', borderRadius: 10,
                fontSize: 11, fontFamily: 'var(--ff-mono)', textTransform: 'uppercase', letterSpacing: '0.06em',
                display: 'flex', alignItems: 'center', gap: 6,
              }}>
                <span style={{ color: 'oklch(0.85 0.14 40)' }}>{React.cloneElement(I.spark, { size: 12 })}</span>
                AI · обнаружено 2 паттерна
              </div>

              {/* tools palette */}
              <div style={{
                position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
                display: 'flex', flexDirection: 'column', gap: 4,
                background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(15px)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 12, padding: 6,
              }}>
                {[
                  { i: I.edit, sel: false }, { i: I.target, sel: true },
                  { i: I.layers, sel: false }, { i: I.bolt, sel: false },
                  { i: I.dumbbell, sel: false },
                ].map((t, i) => (
                  <div key={i} style={{
                    width: 32, height: 32, borderRadius: 8,
                    background: t.sel ? 'oklch(0.72 0.14 35)' : 'transparent',
                    color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer',
                  }}>{React.cloneElement(t.i, { size: 15 })}</div>
                ))}
              </div>
            </div>

            {/* timeline + transport */}
            <div style={{
              background: '#15120e', borderTop: '1px solid rgba(255,255,255,0.08)',
              padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 18,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'white' }}>
                <div style={{ width: 32, height: 32, borderRadius: 16, background: 'white', color: '#1a1814', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {React.cloneElement(I.play, { size: 14 })}
                </div>
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: 12 }}>00:01.8 / 00:08.4</div>
              </div>
              <div style={{ flex: 1, position: 'relative', height: 32 }}>
                {/* waveform-ish */}
                <div style={{ position: 'absolute', top: 12, left: 0, right: 0, height: 8, background: 'rgba(255,255,255,0.08)', borderRadius: 2 }} />
                <div style={{ position: 'absolute', top: 12, left: 0, width: '22%', height: 8, background: 'white', borderRadius: 2 }} />
                {/* annotation markers */}
                {[
                  { left: '22%', c: 'oklch(0.72 0.14 35)', l: 'knee' },
                  { left: '38%', c: 'rgba(74, 222, 128, 1)', l: 'bar' },
                  { left: '60%', c: 'rgba(96, 165, 250, 1)', l: 'torso' },
                ].map((m, i) => (
                  <div key={i} style={{
                    position: 'absolute', top: 0, left: m.left, transform: 'translateX(-50%)',
                    width: 1.5, height: 32, background: m.c,
                  }}>
                    <div style={{
                      position: 'absolute', top: -6, left: '50%', transform: 'translateX(-50%)',
                      width: 8, height: 8, borderRadius: 4, background: m.c,
                    }} />
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8, color: 'rgba(255,255,255,0.6)' }}>
                {['0.25×', '0.5×', '1×', '2×'].map((s, i) => (
                  <div key={s} style={{
                    fontFamily: 'var(--ff-mono)', fontSize: 11,
                    padding: '4px 6px', borderRadius: 4,
                    background: i === 0 ? 'rgba(255,255,255,0.12)' : 'transparent',
                    color: i === 0 ? 'white' : 'rgba(255,255,255,0.6)',
                  }}>{s}</div>
                ))}
              </div>
            </div>
          </div>

          {/* sidebar — notes */}
          <div style={{
            background: 'var(--surface)', borderLeft: '1px solid var(--line)',
            overflow: 'auto', display: 'flex', flexDirection: 'column',
          }}>
            <div style={{ padding: '16px 18px', borderBottom: '1px solid var(--line)' }}>
              <div className="psh-eyebrow">Заметки</div>
              <div className="psh-display" style={{ fontSize: 18, marginTop: 4 }}>2 пометки на видео</div>
            </div>

            {[
              {
                c: 'oklch(0.72 0.14 35)', t: '00:01.8',
                title: 'Колено уходит за линию пятки',
                note: 'На глубине угол 112°. Рекомендую 100–105° для текущего стажа. Попробуй чуть шире постановку.',
                ai: true,
              },
              {
                c: 'rgba(74, 222, 128, 1)', t: '00:03.1',
                title: 'Bar path — есть дрейф',
                note: 'Гриф уходит вперёд на ~8мм в bottom. Чаще держим upper back плотно сжатым.',
                ai: true,
              },
              {
                c: 'rgba(96, 165, 250, 1)', t: '00:04.6',
                title: 'Torso angle хороший',
                note: '42° на bottom — отлично для твоего torso/femur ratio. Сохраняй.',
                ai: false,
              },
            ].map((n, i) => (
              <div key={i} style={{
                padding: 16, borderBottom: '1px solid var(--line)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 4, background: n.c }} />
                  <div style={{ fontFamily: 'var(--ff-mono)', fontSize: 10, color: 'var(--muted)' }}>{n.t}</div>
                  {n.ai && <Tag style={{ marginLeft: 'auto', color: 'var(--accent)', borderColor: 'color-mix(in oklch, var(--accent) 30%, transparent)' }}>AI</Tag>}
                </div>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)', marginBottom: 4 }}>{n.title}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.45 }}>{n.note}</div>
                <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                  <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--ff-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: 4 }}>
                    {React.cloneElement(I.edit, { size: 11 })} ред.
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--ff-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: 4 }}>
                    {React.cloneElement(I.video, { size: 11 })} клип
                  </div>
                </div>
              </div>
            ))}

            {/* composer */}
            <div style={{ padding: 16, borderTop: '1px solid var(--line)', marginTop: 'auto' }}>
              <div style={{
                background: 'var(--bg-2)', border: '1px solid var(--line)',
                borderRadius: 10, padding: 12, fontSize: 12, color: 'var(--subtle)',
                fontFamily: 'var(--ff-display)', minHeight: 50, fontStyle: 'italic',
              }}>добавить пометку на 00:01.8...</div>
              <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                <button className="psh-btn psh-btn-ghost" style={{ fontSize: 11, padding: '6px 10px' }}>
                  {React.cloneElement(I.video, { size: 12 })} Видео-ответ
                </button>
                <button className="psh-btn psh-btn-primary" style={{ fontSize: 11, padding: '6px 10px', marginLeft: 'auto' }}>
                  Сохранить
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

Object.assign(window, {
  TrainerFrame, CoachRail,
  TrainerRoster, TrainerAthlete, TrainerBuilder, TrainerVideo,
});
