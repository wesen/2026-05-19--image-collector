// SVG / ASCII placeholders — match the reference aesthetic.
// All exported on window.Art so views can render <Art name="mountains" />.

const ArtMountains = ({ s = 1 }) => (
  <svg viewBox="0 0 200 110" fill="none" stroke="currentColor" strokeWidth={s * 0.7}>
    <g>
      {/* wireframe ridges */}
      {Array.from({ length: 9 }).map((_, i) => {
        const y = 30 + i * 7;
        const pts = Array.from({ length: 12 }).map((_, j) => {
          const x = j * 18 + (i % 2) * 9;
          const dy = Math.sin(j * 1.3 + i * 0.7) * (18 - i * 1.6);
          return `${x},${y - dy}`;
        }).join(' ');
        return <polyline key={i} points={pts} />;
      })}
      {/* peaks */}
      {Array.from({ length: 8 }).map((_, j) => {
        const x = 18 + j * 23;
        return <line key={j} x1={x} y1={28} x2={x} y2={94} strokeDasharray="1 2" opacity={0.4} />;
      })}
    </g>
  </svg>
);

const ArtQuote = () => (
  <div style={{
    fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 1.5,
    width: '100%', padding: '4px 8px',
  }}>
    <div>The arrangement of</div>
    <div>complexity.</div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, fontSize: 11, letterSpacing: '0.06em' }}>
      <span style={{ width: 36, height: 1, background: 'currentColor' }}></span>
      <span>D. SAFFER</span>
    </div>
  </div>
);

const ArtDiagram = ({ s = 1 }) => (
  <svg viewBox="0 0 220 110" fill="none" stroke="currentColor" strokeWidth={s * 1.2}>
    <rect x="20" y="14" width="48" height="26" />
    <rect x="150" y="14" width="48" height="26" />
    <rect x="20" y="74" width="48" height="26" />
    <rect x="150" y="74" width="48" height="26" />
    <path d="M68 27 C 100 27, 120 27, 150 27" />
    <path d="M68 87 C 100 87, 120 87, 150 87" />
    <path d="M44 40 C 44 60, 174 50, 174 74" />
  </svg>
);

const ArtDotCircle = () => (
  <svg viewBox="0 0 120 120">
    <defs>
      <radialGradient id="dc" cx="35%" cy="35%">
        <stop offset="0%" stopColor="#fff" />
        <stop offset="100%" stopColor="#000" />
      </radialGradient>
      <pattern id="dots" width="3" height="3" patternUnits="userSpaceOnUse">
        <circle cx="1.5" cy="1.5" r="0.9" fill="currentColor" />
      </pattern>
      <mask id="m">
        <rect width="120" height="120" fill="url(#dc)" />
      </mask>
    </defs>
    <circle cx="60" cy="60" r="54" fill="url(#dots)" mask="url(#m)" />
  </svg>
);

const ArtAphorism = () => (
  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 1.5, padding: '4px 6px' }}>
    <div>EVERY SYSTEM</div>
    <div>IS A MODEL</div>
    <div>OF A CHOICE.</div>
    <div style={{ width: 60, height: 1, background: 'currentColor', marginTop: 12 }}></div>
  </div>
);

const ArtBook = () => (
  <div style={{
    border: '1px solid currentColor', padding: '10px 12px', fontFamily: 'var(--font-mono)',
    fontSize: 11, lineHeight: 1.4, width: 150,
  }}>
    <div style={{ fontSize: 9, marginBottom: 4 }}>Digital Equipment Corporation</div>
    <div style={{ fontWeight: 600, fontSize: 14 }}>PDP-11</div>
    <div style={{ fontSize: 11 }}>Processor Handbook</div>
    <div style={{ marginTop: 6 }}>1972</div>
    <svg viewBox="0 0 60 12" width="60" height="12" style={{ marginTop: 6 }}>
      {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => (
        <rect key={i} x={i*5} y={0} width="4" height="12" fill={i%3?'currentColor':'none'} stroke="currentColor" />
      ))}
    </svg>
  </div>
);

const ArtAlphabet = () => (
  <pre style={{
    fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 1.3,
    letterSpacing: '0.18em', margin: 0,
  }}>{`A B C D E F G H I J K
L M N O P Q R S T U U
V W X Y Z 1 2 3 4 5 6
7 8 9 0 - + / , . .`}</pre>
);

const ArtFlow = ({ s = 1 }) => (
  <svg viewBox="0 0 240 90" fill="none" stroke="currentColor" strokeWidth={s * 1.2}>
    <rect x="8" y="20" width="60" height="30" />
    <rect x="92" y="20" width="56" height="30" />
    <rect x="172" y="20" width="60" height="30" />
    <text x="38" y="33" fill="currentColor" fontSize="7" fontFamily="var(--font-mono)" textAnchor="middle">INPUT</text>
    <text x="38" y="42" fill="currentColor" fontSize="7" fontFamily="var(--font-mono)" textAnchor="middle">DATA</text>
    <text x="120" y="40" fill="currentColor" fontSize="7" fontFamily="var(--font-mono)" textAnchor="middle">PROCESS</text>
    <text x="202" y="40" fill="currentColor" fontSize="7" fontFamily="var(--font-mono)" textAnchor="middle">OUTPUT</text>
    <path d="M68 35 L 92 35" markerEnd="url(#arr)" />
    <path d="M148 35 L 172 35" markerEnd="url(#arr)" />
    <path d="M38 50 L 38 75 L 202 75 L 202 50" strokeDasharray="3 3" />
    <defs>
      <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
        <path d="M0 0 L 6 4 L 0 8 Z" fill="currentColor" />
      </marker>
    </defs>
  </svg>
);

const ArtFrames = ({ s = 1 }) => (
  <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth={s * 1.4}>
    <rect x="10" y="10" width="100" height="100" />
    <rect x="32" y="32" width="56" height="56" />
    <rect x="50" y="50" width="20" height="20" />
  </svg>
);

const ArtQuote2 = () => (
  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 1.5, padding: '4px 6px' }}>
    <div>In the beginning,</div>
    <div>the interface was</div>
    <div>also the machine.</div>
    <div style={{ width: 56, height: 1, background: 'currentColor', marginTop: 12 }}></div>
  </div>
);

const ArtNetwork = () => {
  const nodes = [
    [20,40],[50,18],[78,38],[110,22],[140,46],[170,28],[185,60],
    [160,80],[120,72],[88,86],[60,68],[30,82],
  ];
  const edges = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,0],[2,9],[1,10],[4,8],[5,7]];
  return (
    <svg viewBox="0 0 210 110" fill="none" stroke="currentColor" strokeWidth="1.1">
      {edges.map(([a,b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
      ))}
      {nodes.map(([x,y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 2.6} fill="currentColor" />
      ))}
    </svg>
  );
};

const ArtTerminal = () => (
  <pre style={{
    fontFamily: 'var(--font-mono)', fontSize: 11, lineHeight: 1.35,
    margin: 0, padding: '4px 6px',
  }}>{`> DIR SYSTEM
.
..
CONFIG    SYS
COMMAND   COM
FORMAT    COM
>`}</pre>
);

const ArtCrt = () => (
  <svg viewBox="0 0 160 100" fill="none" stroke="currentColor" strokeWidth="1.2">
    <rect x="6" y="6" width="148" height="88" rx="6" />
    <rect x="14" y="14" width="132" height="72" rx="2" strokeDasharray="2 3" />
    {Array.from({ length: 6 }).map((_, i) => (
      <line key={i} x1="20" y1={22 + i * 10} x2={60 + (i % 3) * 30} y2={22 + i * 10} />
    ))}
    <circle cx="125" cy="60" r="8" />
    <rect x="20" y="78" width="6" height="6" fill="currentColor" />
  </svg>
);

const ArtManuscript = () => (
  <svg viewBox="0 0 140 110" fill="none" stroke="currentColor" strokeWidth="1.1">
    <rect x="10" y="6" width="120" height="98" />
    {Array.from({ length: 14 }).map((_, i) => (
      <line key={i} x1="20" y1={18 + i * 6} x2={120 - (i % 4) * 12} y2={18 + i * 6} />
    ))}
  </svg>
);

const ArtFace = () => (
  <pre style={{
    fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 1.2,
    margin: 0, padding: '4px 6px', textAlign: 'center',
  }}>{`  .--.
 ( oo)
  \\__/
  /||\\
   /\\`}</pre>
);

const ArtCircuit = () => (
  <svg viewBox="0 0 180 110" fill="none" stroke="currentColor" strokeWidth="1.1">
    <path d="M10 60 H 40 V 30 H 80 V 60 H 110 V 80 H 150 V 30 H 170" />
    <path d="M10 90 H 60 V 50 H 90 V 90 H 130 V 60 H 170" strokeDasharray="2 2" />
    <rect x="36" y="26" width="8" height="8" fill="currentColor" />
    <rect x="76" y="56" width="8" height="8" fill="currentColor" />
    <rect x="106" y="76" width="8" height="8" fill="currentColor" />
    <rect x="146" y="26" width="8" height="8" fill="currentColor" />
    <circle cx="55" cy="50" r="3" />
    <circle cx="95" cy="90" r="3" />
    <circle cx="125" cy="60" r="3" />
  </svg>
);

const Art = ({ name, s = 1 }) => {
  switch (name) {
    case 'mountains':  return <ArtMountains s={s} />;
    case 'quote':      return <ArtQuote />;
    case 'diagram':    return <ArtDiagram s={s} />;
    case 'dotcircle':  return <ArtDotCircle />;
    case 'aphorism':   return <ArtAphorism />;
    case 'book':       return <ArtBook />;
    case 'alphabet':   return <ArtAlphabet />;
    case 'flow':       return <ArtFlow s={s} />;
    case 'frames':     return <ArtFrames s={s} />;
    case 'quote2':     return <ArtQuote2 />;
    case 'network':    return <ArtNetwork />;
    case 'terminal':   return <ArtTerminal />;
    case 'crt':        return <ArtCrt />;
    case 'manuscript': return <ArtManuscript />;
    case 'face':       return <ArtFace />;
    case 'circuit':    return <ArtCircuit />;
    default:           return <ArtFrames />;
  }
};

window.Art = Art;
