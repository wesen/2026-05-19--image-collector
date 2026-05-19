// Pre-generated random positions for deterministic rendering
const SMUDGE_CIRCLES = Array.from({ length: 60 }).map((_, i) => ({
  cx: (Math.sin(i * 7.3) * 0.5 + 0.5) * 22,
  cy: (Math.cos(i * 5.1) * 0.5 + 0.5) * 80,
  r: (Math.sin(i * 3.7) * 0.5 + 0.5) * 1.3,
}));

const DOT_MATRIX = Array.from({ length: 48 }).map((_, i) => {
  const r = Math.floor(i / 8);
  const c = i % 8;
  return { cx: 3 + c * 4.4, cy: 3 + r * 4.4, on: Math.sin(i * 2.1) > -0.2 };
});

const SCATTER_DOTS = Array.from({ length: 80 }).map((_, i) => ({
  cx: (Math.sin(i * 4.3) * 0.5 + 0.5) * 36,
  cy: (Math.cos(i * 3.7) * 0.5 + 0.5) * 14,
  r: (Math.sin(i * 1.9) * 0.5 + 0.5) * 0.8,
}));

export default function MarginDecor() {
  return (
    <>
      {/* corner crop marks */}
      <span className="crop tl"></span>
      <span className="crop tr"></span>
      <span className="crop bl"></span>
      <span className="crop br"></span>

      {/* bitstream top-right */}
      <div className="deco mute" style={{ top: 14, right: 130 }}>1010   0101   1010</div>

      {/* dot blocks top-right edge */}
      <div className="deco" style={{ top: 12, right: 14 }}>
        <span style={{ display: 'inline-flex', gap: 6 }}>
          {[0,1,2,3].map(i => <i key={i} style={{ width: 7, height: 7, background: '#111', display: 'inline-block' }}></i>)}
        </span>
      </div>

      {/* tick column left */}
      <div className="deco" style={{ top: 120, left: 4, lineHeight: 1.4 }}>{`|\n|\n|\n|\n+\n|\n|\n+\n|`}</div>

      {/* halftone smudge left */}
      <svg className="smudge" style={{ top: 360, left: 0, width: 22, height: 80 }} viewBox="0 0 22 80">
        {SMUDGE_CIRCLES.map((c, i) => (
          <circle key={i} cx={c.cx} cy={c.cy} r={c.r} fill="#111" />
        ))}
      </svg>

      {/* tag column right */}
      <div className="deco mute" style={{ top: 200, right: 14, lineHeight: 1.6 }}>{`/  A\n/  X\n/  B\n/  /\nC C C`}</div>

      {/* dot matrix bottom-right */}
      <svg className="smudge" style={{ bottom: 220, right: 16, width: 38, height: 28 }} viewBox="0 0 38 28">
        {DOT_MATRIX.map((d, i) => (
          <circle key={i} cx={d.cx} cy={d.cy} r={1.3} fill={d.on ? '#111' : 'none'} />
        ))}
      </svg>

      {/* code refs bottom-right */}
      <div className="deco mute" style={{ bottom: 90, right: 14, lineHeight: 1.6 }}>{`00_142\nAA_09\nZX_17\nQ1`}</div>

      {/* tiny arc bottom-right */}
      <svg className="smudge" style={{ bottom: 56, right: 60, width: 80, height: 80 }} viewBox="0 0 80 80">
        <path d="M 6 78 A 72 72 0 0 1 78 6" fill="none" stroke="#111" />
      </svg>

      {/* L mark bottom-center */}
      <div className="deco" style={{ bottom: 40, left: '52%' }}>{'└'}</div>

      {/* dotted scattering top-center */}
      <svg className="smudge" style={{ top: 8, left: '36%', width: 36, height: 14 }} viewBox="0 0 36 14">
        {SCATTER_DOTS.map((d, i) => (
          <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill="#111" />
        ))}
      </svg>
    </>
  );
}
