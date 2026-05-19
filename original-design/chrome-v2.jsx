// Chrome v2 — top bar, status bar, margin decor. All typography via role classes.
const { useState: useS2, useEffect: useE2 } = React;

function MarginDecorV2() {
  return (
    <React.Fragment>
      <span className="crop tl"></span>
      <span className="crop tr"></span>
      <span className="crop bl"></span>
      <span className="crop br"></span>

      <div className="deco mute" style={{ top: 14, right: 130 }}>1010   0101   1010</div>

      <div className="deco" style={{ top: 12, right: 14 }}>
        <span style={{ display: 'inline-flex', gap: 6 }}>
          <i style={{ width: 7, height: 7, background: '#111', display: 'inline-block' }}></i>
          <i style={{ width: 7, height: 7, background: '#111', display: 'inline-block' }}></i>
          <i style={{ width: 7, height: 7, background: '#111', display: 'inline-block' }}></i>
          <i style={{ width: 7, height: 7, background: '#111', display: 'inline-block' }}></i>
        </span>
      </div>

      <div className="deco" style={{ top: 120, left: 4, lineHeight: 1.4 }}>{`|\n|\n|\n|\n+\n|\n|\n+\n|`}</div>

      <svg className="smudge" style={{ top: 360, left: 0, width: 22, height: 80 }} viewBox="0 0 22 80">
        {Array.from({ length: 60 }).map((_, i) => (
          <circle key={i} cx={Math.random()*22} cy={Math.random()*80} r={Math.random()*1.3} fill="#111" />
        ))}
      </svg>

      <div className="deco mute" style={{ top: 200, right: 14, lineHeight: 1.6 }}>{`/  A\n/  X\n/  B\n/  /\nC C C`}</div>

      <svg className="smudge" style={{ bottom: 220, right: 16, width: 38, height: 28 }} viewBox="0 0 38 28">
        {Array.from({ length: 6 }).map((_, r) =>
          Array.from({ length: 8 }).map((_, c) => (
            <circle key={`${r}_${c}`} cx={3 + c * 4.4} cy={3 + r * 4.4} r={1.3} fill={Math.random() > 0.4 ? '#111' : 'none'} />
          ))
        )}
      </svg>

      <div className="deco mute" style={{ bottom: 90, right: 14, lineHeight: 1.6 }}>{`00_142\nAA_09\nZX_17\nQ1`}</div>

      <svg className="smudge" style={{ bottom: 56, right: 60, width: 80, height: 80 }} viewBox="0 0 80 80">
        <path d="M 6 78 A 72 72 0 0 1 78 6" fill="none" stroke="#111" />
      </svg>

      <div className="deco" style={{ bottom: 40, left: '52%' }}>{`└`}</div>

      <svg className="smudge" style={{ top: 8, left: '36%', width: 36, height: 14 }} viewBox="0 0 36 14">
        {Array.from({ length: 80 }).map((_, i) => (
          <circle key={i} cx={Math.random()*36} cy={Math.random()*14} r={Math.random()*0.8} fill="#111" />
        ))}
      </svg>
    </React.Fragment>
  );
}

function TopBarV2({ route, setRoute }) {
  const tabs = [
    { id: 'grid',        label: 'library' },
    { id: 'collections', label: 'collections' },
    { id: 'search',      label: 'search' },
    { id: 'profile',     label: 'profile' },
  ];
  const isActive = (id) => route.name === id
    || (route.name === 'detail' && id === 'grid')
    || (route.name === 'collection' && id === 'collections');

  return (
    <header className="topbar">
      <div className="brand caption" onClick={() => setRoute({ name: 'grid' })}>
        <span className="sq"></span>
        <span>link-collector</span>
      </div>
      <nav className="nav">
        {tabs.map(t => (
          <button
            key={t.id}
            className={(isActive(t.id) ? 'caption active' : 'label')}
            onClick={() => setRoute({ name: t.id })}
          >{t.label.toUpperCase()}</button>
        ))}
      </nav>
      <div className="right">
        <span className="label">1010   0101   1010</span>
        <span className="dots"><i></i><i></i><i></i><i></i></span>
        <button
          className="btn icon-btn"
          title="Add"
          onClick={() => window.dispatchEvent(new CustomEvent('open-upload'))}
        >+ ADD</button>
      </div>
    </header>
  );
}

function StatusBarV2({ left = 'A PRIVATE ARCHIVE', total = 142, page = '01' }) {
  return (
    <footer className="statusbar">
      <div className="left">
        <span className="dot"></span>
        <span className="badge label">{left}</span>
      </div>
      <div className="center label">
        <span>/  /  /  /  /  /  /</span>
        <span className="dot"></span>
        <span className="dot" style={{ background: '#8a8a85' }}></span>
        <span className="dot"></span>
        <span>+</span>
        <span>·  ·  ·  ·  ·  ·  ·</span>
      </div>
      <div className="right label">TOTAL {String(total).padStart(3,'0')} ITEMS · PAGE {page}</div>
    </footer>
  );
}

Object.assign(window, { MarginDecorV2, TopBarV2, StatusBarV2 });
