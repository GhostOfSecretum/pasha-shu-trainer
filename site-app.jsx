// site-app.jsx — Router, Landing, Client/Trainer web shells

// ─────────────────── Router ───────────────────
function useHashRoute() {
  const get = () => (typeof location !== 'undefined' ? location.hash.replace(/^#/, '') : '') || '/';
  const [path, setPath] = React.useState(get);
  React.useEffect(() => {
    const h = () => setPath(get());
    window.addEventListener('hashchange', h);
    return () => window.removeEventListener('hashchange', h);
  }, []);
  return [path, (p) => { window.location.hash = '#' + p; }];
}

function useMedia(q) {
  const [m, setM] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  React.useEffect(() => {
    const mql = window.matchMedia(q);
    const h = () => setM(mql.matches);
    mql.addEventListener?.('change', h) ?? mql.addListener(h);
    return () => mql.removeEventListener?.('change', h) ?? mql.removeListener(h);
  }, [q]);
  return m;
}

// ─────────────────── Landing ───────────────────
function Landing({ nav }) {
  return (
    <div className="psh lp">
      <nav className="lp-nav">
        <div className="lp-brand">
          <div className="lp-mark">p̆</div>
          <div>
            <div className="lp-brand-name">Pasha Shu Trainer</div>
            <div className="lp-brand-sub">v 2.4 · beta</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <a href="#/client/today" className="psh-btn psh-btn-ghost" style={{ fontSize: 13 }}>Демо клиента</a>
          <a href="#/trainer/roster" className="psh-btn psh-btn-primary" style={{ fontSize: 13 }}>Войти как тренер</a>
        </div>
      </nav>

      <div className="lp-hero">
        <div className="lp-eyebrow">Online coaching · v2.4</div>
        <h1 className="lp-h1">
          Pasha Shu<br/>
          <span className="lp-h1-italic">Trainer.</span>
        </h1>
        <p className="lp-lede">
          Силовая аналитика, периодизация и человеческое сопровождение&nbsp;— в одном месте. Твой любимый тренер всегда рядом.
        </p>

        <div className="lp-roles">
          <a href="#/client/today" className="lp-role">
            <div className="lp-role-num">1.</div>
            <div className="lp-role-h">
              Я <span className="lp-italic" style={{ fontStyle: 'italic' }}>клиент</span>
              <span className="lp-role-h-italic">тренируюсь с Шу</span>
            </div>
            <div className="lp-role-list">
              <div className="lp-role-list-item">Программа на сегодня в один клик</div>
              <div className="lp-role-list-item">Прогресс, графики, PR-уведомления</div>
              <div className="lp-role-list-item">Check-ins, mood, streaks</div>
              <div className="lp-role-list-item">Чат с Шу + AI-ассистент 24/7</div>
              <div className="lp-role-list-item">Видео-разбор техники</div>
            </div>
            <div className="lp-role-cta">Открыть кабинет {React.cloneElement(I.arrow, { size: 14 })}</div>
          </a>

          <a href="#/trainer/roster" className="lp-role">
            <div className="lp-role-num">2.</div>
            <div className="lp-role-h">
              Я <span style={{ fontStyle: 'italic' }}>тренер</span>
              <span className="lp-role-h-italic">веду клиентов</span>
            </div>
            <div className="lp-role-list">
              <div className="lp-role-list-item">Команда: adherence, fatigue, attention</div>
              <div className="lp-role-list-item">Аналитика по атлету: 1RM, volume, recovery</div>
              <div className="lp-role-list-item">Программирование: блоки, циклы, шаблоны</div>
              <div className="lp-role-list-item">Видео-разбор уровня Coach's Eye</div>
              <div className="lp-role-list-item">AI-инсайты и smart adherence</div>
            </div>
            <div className="lp-role-cta">Открыть Coach Studio {React.cloneElement(I.arrow, { size: 14 })}</div>
          </a>
        </div>

        <div className="lp-features">
          {[
            { e: '1', t: 'Силовая аналитика', s: 'auto 1RM, volume landmarks (MEV/MAV/MRV), fatigue, AI-progression.' },
            { e: '2', t: 'Сопровождение', s: 'Check-ins, mood, привычки, streaks. Реальная коммуникация с тренером.' },
            { e: '3', t: 'Программирование', s: 'Периодизация по блокам. Шаблоны и массовое редактирование.' },
            { e: '4', t: 'Технический разбор', s: 'Видео-аннотации, slow-motion, AI-разметка, side-by-side.' },
          ].map(p => (
            <div key={p.e}>
              <div className="lp-feat-eyebrow">{p.e}.</div>
              <div className="lp-feat-h">{p.t}</div>
              <div className="lp-feat-s">{p.s}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="lp-footer">
        <div>© 2026 · Pasha Shu Trainer</div>
        <div>Hi-fi prototype · работает в браузере на любом устройстве</div>
      </div>
    </div>
  );
}

// ─────────────────── Client shell ───────────────────
// Wraps the existing client screens (which already include ClientTabBar) in a
// web-appropriate frame: full-bleed on mobile, centered phone-card on desktop.
function ClientShell({ tweaks, children, kind = 'panel', topbarTitle }) {
  // kind: 'panel' = scroll content w/ top bar + tab bar (Today, Progress, Check-in)
  //       'full'  = full-bleed screen, no chrome (Workout, Coach, Video)
  const desktop = useMedia('(min-width: 880px)');
  return (
    <div className="psh web-client-root"
      data-theme={tweaks.theme}
      data-density={tweaks.density === 'default' ? null : tweaks.density}
      data-palette={tweaks.palette === 'warm' ? null : tweaks.palette}
      data-type={tweaks.type === 'editorial' ? null : tweaks.type}
    >
      {/* Desktop: editorial side panel */}
      <aside className="web-client-side">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <a href="#/" style={{
              width: 40, height: 40, background: 'var(--ink)', color: 'var(--bg)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8,
              fontFamily: 'var(--ff-display)', fontStyle: 'italic', fontSize: 22, letterSpacing: '-0.02em',
            }}>p̆</a>
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, whiteSpace: 'nowrap' }}>Pasha Shu Trainer</div>
              <div className="psh-eyebrow" style={{ fontSize: 10 }}>Личный кабинет</div>
            </div>
          </div>

          <div style={{ marginTop: 56 }}>
            <div className="psh-eyebrow">Сегодня</div>
            <div className="psh-display" style={{ fontSize: 56, lineHeight: 0.95, marginTop: 12 }}>
              Среда,<br/><span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>14 мая</span>
            </div>
            <div className="psh-display psh-italic" style={{ fontSize: 22, lineHeight: 1.3, color: 'var(--ink-2)', marginTop: 18, maxWidth: 420 }}>
              «Сегодня хороший день для рабочих весов. Подними RPE на 0.5 если чувствуешь.»
            </div>
            <div style={{ marginTop: 10, fontSize: 12, color: 'var(--muted)' }}>— Шу, 9:14</div>
          </div>
        </div>

        <div>
          <div className="psh-eyebrow" style={{ marginBottom: 10 }}>Подсказка</div>
          <div style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.5, maxWidth: 420 }}>
            Открой приложение на телефоне — там полный экран и удобнее на тренировке.
            Эта страница работает и на компьютере, и на смартфоне.
          </div>
          <div style={{ marginTop: 22, fontFamily: 'var(--ff-mono)', fontSize: 10.5, color: 'var(--subtle)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            v2.4 · build #1429
          </div>
        </div>
      </aside>

      {/* Desktop stage with phone-card OR mobile full-bleed */}
      <div className={desktop ? 'web-client-stage' : ''} style={!desktop ? { flex: 1, display: 'flex' } : {}}>
        <div className="web-client-frame">
          {kind === 'panel' && (
            <div className="web-topbar">
              <a href="#/" className="web-topbar-brand">
                <div className="web-topbar-mark">p̆</div>
                <span>{topbarTitle || 'Pasha Shu'}</span>
              </a>
              <div style={{ display: 'flex', gap: 8 }}>
                <div className="web-topbar-action">{React.cloneElement(I.bell, { size: 16 })}</div>
                <a href="#/client/me" className="web-topbar-action">{React.cloneElement(I.user, { size: 16 })}</a>
              </div>
            </div>
          )}
          <div className={kind === 'full' ? 'web-client-content full web-scroll' : 'web-client-content web-scroll'}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

// Map client routes to screens
function ClientRouter({ path, tweaks }) {
  if (path === '/client' || path === '/client/' || path === '/client/today') {
    return <ClientShell tweaks={tweaks} kind="panel"><ClientToday /></ClientShell>;
  }
  if (path === '/client/workout') {
    return <ClientShell tweaks={tweaks} kind="full"><ClientWorkout /></ClientShell>;
  }
  if (path === '/client/progress') {
    return <ClientShell tweaks={tweaks} kind="panel"><ClientProgress /></ClientShell>;
  }
  if (path === '/client/checkin') {
    return <ClientShell tweaks={tweaks} kind="panel"><ClientCheckIn /></ClientShell>;
  }
  if (path === '/client/coach') {
    return <ClientShell tweaks={tweaks} kind="full"><ClientCoach /></ClientShell>;
  }
  if (path === '/client/video') {
    return <ClientShell tweaks={tweaks} kind="full"><ClientVideo /></ClientShell>;
  }
  if (path === '/client/me') {
    return <ClientShell tweaks={tweaks} kind="panel"><ClientMe /></ClientShell>;
  }
  return <ClientShell tweaks={tweaks} kind="panel"><ClientToday /></ClientShell>;
}

// Simple "Me" stub since the tab bar exposes /me
function ClientMe() {
  return (
    <>
      <div style={{ padding: '8px 24px 0' }}>
        <div className="psh-eyebrow" style={{ marginTop: 8 }}>Профиль</div>
        <div className="psh-display" style={{ fontSize: 30, lineHeight: 1.05, marginTop: 6, marginBottom: 18 }}>
          Анна <span style={{ fontStyle: 'italic' }}>Орлова</span>
        </div>

        <div className="psh-card" style={{ padding: 18, marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Avatar name="Анна Орлова" color="oklch(0.65 0.10 30)" size={56} />
            <div>
              <div style={{ fontWeight: 500, fontSize: 15 }}>Анна Орлова</div>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>с Шу 14 месяцев · Hypertrophy</div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--line)' }}>
            {[{l:'PR блок',v:'4'},{l:'Streak',v:'23'},{l:'Месяцев',v:'14'}].map(s => (
              <div key={s.l}>
                <div className="psh-eyebrow" style={{ fontSize: 9 }}>{s.l}</div>
                <div className="psh-num" style={{ fontSize: 22, fontWeight: 300, marginTop: 2 }}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>

        {[
          { i: I.target, l: 'Цели и тестирование', v: 'PR meet 12 июня' },
          { i: I.cog, l: 'Настройки тренировок', v: '3 сессии · 60 мин' },
          { i: I.heart, l: 'Recovery интеграции', v: 'Whoop · подкл.' },
          { i: I.bell, l: 'Уведомления', v: 'утро · вечер' },
          { i: I.share, l: 'Поделиться приложением', v: '' },
        ].map(r => (
          <div key={r.l} className="psh-card" style={{ padding: 14, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ color: 'var(--muted)' }}>{React.cloneElement(r.i, { size: 18 })}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13.5, fontWeight: 500 }}>{r.l}</div>
              {r.v && <div style={{ fontSize: 11, color: 'var(--muted)' }}>{r.v}</div>}
            </div>
            <div style={{ color: 'var(--subtle)' }}>{React.cloneElement(I.chev, { size: 14 })}</div>
          </div>
        ))}

        <a href="#/" style={{
          display: 'block', marginTop: 18, marginBottom: 100, padding: '12px 0',
          textAlign: 'center', fontFamily: 'var(--ff-mono)', fontSize: 11,
          textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)',
        }}>Выйти из аккаунта</a>
      </div>
      <ClientTabBar active="me" />
    </>
  );
}

// ─────────────────── Trainer shell ───────────────────
// The trainer screens return <CoachRail/>+<content/>. On desktop we use their own
// inline rail; on mobile we hide that one and show a slide-out drawer copy instead.
function TrainerRouter({ path, tweaks }) {
  let active = 'roster';
  let screen = <TrainerRoster />;
  if (path === '/trainer/athlete' || path.startsWith('/trainer/athlete/')) { screen = <TrainerAthlete />; active = 'roster'; }
  else if (path === '/trainer/programs') { screen = <TrainerBuilder />; active = 'programs'; }
  else if (path === '/trainer/video') { screen = <TrainerVideo />; active = 'video'; }
  else if (path === '/trainer/inbox') { screen = <TrainerInbox />; active = 'inbox'; }
  else if (path === '/trainer/market') { screen = <TrainerMarket />; active = 'market'; }
  else if (path === '/trainer/lab') { screen = <TrainerLab />; active = 'lab'; }

  return <TrainerWebFrame tweaks={tweaks} activeRail={active}>{screen}</TrainerWebFrame>;
}

// Trainer web frame: shows rail on desktop, drawer on mobile. The original screen
// brings its own rail which we hide via CSS on mobile (drawer shows our copy).
// We override by simply rendering the screen — its rail is its first child.
function TrainerWebFrame({ tweaks, activeRail, children }) {
  const [drawer, setDrawer] = React.useState(false);
  React.useEffect(() => { setDrawer(false); }, [activeRail]);
  return (
    <div className={'psh web-trainer-root' + (drawer ? ' drawer-open' : '')}
      data-theme={tweaks.theme}
      data-density={tweaks.density === 'default' ? null : tweaks.density}
      data-palette={tweaks.palette === 'warm' ? null : tweaks.palette}
      data-type={tweaks.type === 'editorial' ? null : tweaks.type}
    >
      <div className="web-trainer-backdrop" onClick={() => setDrawer(false)} />
      {/* Mobile drawer */}
      <div className="web-trainer-rail-wrap web-trainer-rail-mobile">
        <CoachRail active={activeRail} />
      </div>
      <div className="web-trainer-main">
        <div className="web-trainer-topbar">
          <button className="menu-btn" onClick={() => setDrawer(d => !d)}>{React.cloneElement(I.filter, { size: 16 })}</button>
          <a href="#/" className="web-trainer-topbar-brand">
            <span style={{
              width: 26, height: 26, background: 'var(--ink)', color: 'var(--bg)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 5,
              fontFamily: 'var(--ff-display)', fontStyle: 'italic', fontSize: 14,
            }}>p̆</span>
            <span>Coach Studio</span>
          </a>
          <Avatar name="Pasha Shu" color="oklch(0.40 0.06 30)" size={28} />
        </div>
        <div className="web-trainer-page">{children}</div>
      </div>
    </div>
  );
}

// ─────────────────── Stub trainer pages ───────────────────
function StubPage({ rail, title, sub, body }) {
  return (
    <>
      <CoachRail active={rail} />
      <div style={{ flex: 1, overflow: 'auto', padding: '40px 36px' }}>
        <div className="psh-eyebrow">{sub || 'В разработке'}</div>
        <div className="psh-display" style={{ fontSize: 42, lineHeight: 1.05, marginTop: 6, marginBottom: 24, maxWidth: 720 }}>{title}</div>
        {body}
      </div>
    </>
  );
}

function TrainerInbox() {
  const inbox = [
    { from: 'Maya Lindqvist', when: '2 мин назад', text: 'Шу, не могу записаться сегодня — давление весь день. Перенесём?', tag: 'attention' },
    { from: 'Дима Кудрин', when: '14 мин назад', text: 'PR! Squat 180×3 — спасибо за pause-вариант.', tag: 'pr' },
    { from: 'Анна Орлова', when: '1 ч назад', text: 'Что насчёт pause-bench? Готова попробовать с пятницы.', tag: 'reply' },
    { from: 'Юра Петров', when: '5 ч назад', text: '[Check-in пропущен — 5-й раз подряд]', tag: 'risk' },
    { from: 'Karina Ten', when: '12 ч назад', text: 'Видео с приседа — посмотришь?', tag: 'video' },
  ];
  return (
    <StubPage rail="inbox" title="Inbox" sub="Сообщения и события · 12 новых"
      body={
        <div className="psh-card" style={{ padding: 0, overflow: 'hidden', maxWidth: 880 }}>
          {inbox.map((m, i) => (
            <div key={i} style={{
              padding: '16px 20px',
              borderBottom: i < inbox.length - 1 ? '1px solid var(--line)' : 'none',
              display: 'flex', alignItems: 'flex-start', gap: 14,
              background: m.tag === 'risk' ? 'var(--danger-soft)' : 'transparent',
            }}>
              <Avatar name={m.from} color={`oklch(0.65 0.10 ${i * 60})`} size={36} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
                  <div style={{ fontWeight: 500, fontSize: 14 }}>{m.from}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--ff-mono)' }}>{m.when}</div>
                </div>
                <div style={{ fontSize: 13, color: 'var(--ink-2)', marginTop: 4, lineHeight: 1.4 }}>{m.text}</div>
                <div style={{ marginTop: 8, display: 'flex', gap: 6 }}>
                  {m.tag === 'pr' && <Tag kind="positive">PR · POSITIVE</Tag>}
                  {m.tag === 'risk' && <Tag kind="danger">RISK</Tag>}
                  {m.tag === 'attention' && <Tag kind="warning">ATTENTION</Tag>}
                  {m.tag === 'reply' && <Tag>REPLY</Tag>}
                  {m.tag === 'video' && <Tag kind="info">VIDEO REVIEW</Tag>}
                </div>
              </div>
            </div>
          ))}
        </div>
      }
    />
  );
}

function TrainerMarket() {
  const programs = [
    { name: 'Hypertrophy 10W', sales: 142, price: '€69', rating: '4.9', new: false },
    { name: 'Powerlifting Peak', sales: 98, price: '€99', rating: '5.0', new: false },
    { name: 'Beginner Strength 8W', sales: 312, price: '€39', rating: '4.8', new: false },
    { name: 'Glute Focus 6W', sales: 187, price: '€49', rating: '4.9', new: true },
  ];
  return (
    <StubPage rail="market" title="Marketplace" sub="Продажа программ · €4 280 в этом месяце"
      body={
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, maxWidth: 980, marginBottom: 24 }}>
            {[
              { l: 'Доход / месяц', v: '€4 280' },
              { l: 'Активных подписчиков', v: '147' },
              { l: 'Средний чек', v: '€58' },
            ].map(s => (
              <div key={s.l} className="psh-card" style={{ padding: 16 }}>
                <div className="psh-eyebrow">{s.l}</div>
                <div className="psh-num" style={{ fontSize: 30, fontWeight: 300, marginTop: 4, letterSpacing: '-0.03em' }}>{s.v}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, maxWidth: 980 }}>
            {programs.map(p => (
              <div key={p.name} className="psh-card" style={{ padding: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div className="psh-display" style={{ fontSize: 22 }}>{p.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>{p.sales} продаж · ★ {p.rating}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="psh-num" style={{ fontSize: 22 }}>{p.price}</div>
                    {p.new && <Tag kind="positive" style={{ marginTop: 4 }}>NEW</Tag>}
                  </div>
                </div>
                <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
                  <button className="psh-btn psh-btn-ghost" style={{ fontSize: 11 }}>Редактировать</button>
                  <button className="psh-btn psh-btn-ghost" style={{ fontSize: 11 }}>Аналитика</button>
                </div>
              </div>
            ))}
          </div>
        </>
      }
    />
  );
}

function TrainerLab() {
  return (
    <StubPage rail="lab" title="Лаборатория" sub="Экспериментальные AI-функции"
      body={
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14, maxWidth: 980 }}>
          {[
            { t: 'AI auto-progression', s: 'Автоматический подбор весов на основе RPE-истории.', on: true },
            { t: 'Video pose-detection', s: 'Авто-разметка ключевых точек на видео.', on: true },
            { t: 'Churn prediction', s: 'Предсказание клиентов под риском ухода (7d horizon).', on: false },
            { t: 'Smart deload', s: 'Авто-предложение разгрузочной недели по fatigue.', on: true },
          ].map(f => (
            <div key={f.t} className="psh-card" style={{ padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent)' }}>
                  {React.cloneElement(I.spark, { size: 14 })}
                  <Tag kind={f.on ? 'positive' : 'default'}>{f.on ? 'ВКЛЮЧЕНО' : 'ВЫКЛ.'}</Tag>
                </div>
              </div>
              <div className="psh-display" style={{ fontSize: 22, marginTop: 10 }}>{f.t}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 6, lineHeight: 1.4 }}>{f.s}</div>
            </div>
          ))}
        </div>
      }
    />
  );
}

// ─────────────────── App ───────────────────
const SITE_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "light",
  "density": "default",
  "type": "editorial",
  "palette": "warm",
  "showAI": true,
  "showRecovery": true,
  "showMarketplace": true
}/*EDITMODE-END*/;

function SiteApp() {
  const [path] = useHashRoute();
  const [t, setTweak] = useTweaks(SITE_DEFAULTS);

  let page;
  if (path === '/' || path === '') {
    page = <Landing />;
  } else if (path.startsWith('/client')) {
    page = <ClientRouter path={path} tweaks={t} />;
  } else if (path.startsWith('/trainer')) {
    page = <TrainerRouter path={path} tweaks={t} />;
  } else {
    page = <Landing />;
  }

  return (
    <div
      data-theme={t.theme}
      data-density={t.density === 'default' ? null : t.density}
      data-palette={t.palette === 'warm' ? null : t.palette}
      data-type={t.type === 'editorial' ? null : t.type}
      style={{ minHeight: '100vh' }}
    >
      {page}

      <TweaksPanel title="Tweaks">
        <TweakSection label="Тема">
          <TweakRadio label="Theme" value={t.theme}
            options={[{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]}
            onChange={v => setTweak('theme', v)} />
        </TweakSection>
        <TweakSection label="Палитра">
          <PaletteChipsSite value={t.palette} onChange={v => setTweak('palette', v)} />
        </TweakSection>
        <TweakSection label="Типографика">
          <TweakRadio label="Type" value={t.type}
            options={[{ value: 'editorial', label: 'Editorial' }, { value: 'modern', label: 'Modern' }]}
            onChange={v => setTweak('type', v)} />
        </TweakSection>
        <TweakSection label="Density">
          <TweakRadio label="Density" value={t.density}
            options={[
              { value: 'compact', label: 'Compact' },
              { value: 'default', label: 'Default' },
              { value: 'roomy', label: 'Roomy' },
            ]} onChange={v => setTweak('density', v)} />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

function PaletteChipsSite({ value, onChange }) {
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

ReactDOM.createRoot(document.getElementById('root')).render(<SiteApp />);
