// Chrome: top bar, footer/statusbar, margin decorations (ASCII / crops)
const { useState, useEffect, useRef, useMemo } = React;

// -------- margin ascii / crop marks --------
function MarginDecor() {
  return (
    <React.Fragment>
      {/* corner crop marks */}
      <span className="crop tl"></span>
      <span className="crop tr"></span>
      <span className="crop bl"></span>
      <span className="crop br"></span>

      {/* bitstream top-right */}
      <div className="deco" style={{ top: 14, right: 120, fontSize: 9, letterSpacing: '0.2em' }}>
        1010   0101   1010
      </div>

      {/* dot blocks top-right edge */}
      <div className="deco" style={{ top: 12, right: 14 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          <span style={{ width: 7, height: 7, background: '#111' }}></span>
          <span style={{ width: 7, height: 7, background: '#111' }}></span>
          <span style={{ width: 7, height: 7, background: '#111' }}></span>
          <span style={{ width: 7, height: 7, background: '#111' }}></span>
        </div>
      </div>

      {/* tick column left */}
      <div className="deco" style={{ top: 120, left: 4, lineHeight: 1.3 }}>
        {`|\n|\n|\n|\n+\n|\n|\n|\n+\n|\n|`}
      </div>

      {/* halftone smudge left */}
      <svg className="smudge" style={{ top: 360, left: 0, width: 22, height: 80 }} viewBox="0 0 22 80">
        {Array.from({ length: 60 }).map((_, i) => {
          const x = Math.random() * 22;
          const y = Math.random() * 80;
          const r = Math.random() * 1.3;
          return <circle key={i} cx={x} cy={y} r={r} fill="#111" />;
        })}
      </svg>

      {/* tag column right */}
      <div className="deco" style={{ top: 180, right: 14, lineHeight: 1.5, fontSize: 10 }}>
        {`/  A\n/  X\n/  B\n/  /\nC C C`}
      </div>

      {/* small dot matrix bottom-right */}
      <svg className="smudge" style={{ bottom: 220, right: 16, width: 38, height: 28 }} viewBox="0 0 38 28">
        {Array.from({ length: 6 }).map((_, r) =>
          Array.from({ length: 8 }).map((_, c) => (
            <circle key={`${r}_${c}`} cx={3 + c * 4.4} cy={3 + r * 4.4} r={1.3} fill={Math.random() > 0.4 ? '#111' : 'none'} />
          ))
        )}
      </svg>

      {/* code refs bottom-right */}
      <div className="deco" style={{ bottom: 80, right: 14, lineHeight: 1.6 }}>
        {`00_142\nAA_09\nZX_17\nQ1`}
      </div>

      {/* tiny arc bottom-right */}
      <svg className="smudge" style={{ bottom: 56, right: 60, width: 80, height: 80 }} viewBox="0 0 80 80">
        <path d="M 6 78 A 72 72 0 0 1 78 6" fill="none" stroke="#111" />
      </svg>

      {/* L mark bottom-center */}
      <div className="deco" style={{ bottom: 40, left: '52%', fontSize: 12 }}>{`└`}</div>

      {/* dotted scattering top-center */}
      <svg className="smudge" style={{ top: 8, left: '36%', width: 36, height: 14 }} viewBox="0 0 36 14">
        {Array.from({ length: 80 }).map((_, i) => (
          <circle key={i} cx={Math.random()*36} cy={Math.random()*14} r={Math.random()*0.8} fill="#111" />
        ))}
      </svg>
    </React.Fragment>
  );
}

// -------- top bar --------
function TopBar({ route, setRoute }) {
  const tabs = [
    { id: 'grid',        label: 'Library' },
    { id: 'collections', label: 'Collections' },
    { id: 'search',      label: 'Search' },
    { id: 'profile',     label: 'Profile' },
  ];
  return (
    <header className="topbar">
      <div className="brand" onClick={() => setRoute({ name: 'grid' })} style={{ cursor: 'pointer' }}>
        <span className="sq"></span>
        <span>LINK COLLECTOR</span>
      </div>
      <nav className="nav">
        {tabs.map(t => (
          <button
            key={t.id}
            className={route.name === t.id || (route.name === 'detail' && t.id === 'grid') || (route.name === 'collection' && t.id === 'collections') ? 'active' : ''}
            onClick={() => setRoute({ name: t.id })}
          >{t.label}</button>
        ))}
      </nav>
      <div className="right">
        <span className="bits">1010   0101   1010</span>
        <span className="dots"><i></i><i></i><i></i><i></i></span>
        <button
          className="btn icon-btn"
          title="Add image"
          onClick={() => window.dispatchEvent(new CustomEvent('open-upload'))}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
            <line x1="7" y1="1" x2="7" y2="13" />
            <line x1="1" y1="7" x2="13" y2="7" />
          </svg>
        </button>
      </div>
    </header>
  );
}

// -------- status bar --------
function StatusBar({ left = 'A PRIVATE COLLECTION', total = 142, page }) {
  return (
    <footer className="statusbar">
      <div className="left">
        <span className="dot"></span>
        <span className="badge">{left}</span>
      </div>
      <div className="center">
        <span>/  /  /  /  /  /  /</span>
        <span className="dot"></span>
        <span className="dot" style={{ background: '#8a8a85' }}></span>
        <span className="dot"></span>
        <span>+</span>
        <span className="gradient"></span>
      </div>
      <div className="right">
        TOTAL {total} ITEMS · PAGE {page || '01/04'}
      </div>
    </footer>
  );
}

Object.assign(window, { MarginDecor, TopBar, StatusBar });
