// All views (screens) of the app
const { useState: useS, useEffect: useE, useMemo: useM, useRef: useR } = React;

// =========================================================
// GRID VIEW (Library / all items) — matches the first reference
// =========================================================
function GridView({ data, density, cardLayout, setRoute }) {
  const [sort, setSort] = useS('Date added');
  const [sortOpen, setSortOpen] = useS(false);
  const sortOpts = ['Date added', 'Name (A→Z)', 'Type', 'Size', 'Random'];

  const sorted = useM(() => {
    const list = [...data.featured];
    if (sort === 'Name (A→Z)') list.sort((a,b) => a.name.localeCompare(b.name));
    else if (sort === 'Type') list.sort((a,b) => a.type.localeCompare(b.type));
    else if (sort === 'Size') list.sort((a,b) => (a.size||'').localeCompare(b.size||''));
    else if (sort === 'Random') list.sort(() => Math.random() - 0.5);
    return list;
  }, [sort, data]);

  return (
    <React.Fragment>
      <div className="metabar">
        <div className="count">{String(data.items.length).padStart(3,' ')} ITEMS</div>
        <div className="sort" onClick={() => setSortOpen(o => !o)} style={{ position: 'relative' }}>
          SORTED BY {sort.toUpperCase()} <span className="caret">▼</span>
          {sortOpen && (
            <div style={{
              position: 'absolute', top: 'calc(100% + 6px)', left: '50%', transform: 'translateX(-50%)',
              border: '1px solid #111', background: 'var(--paper)', zIndex: 10, minWidth: 180,
            }} onClick={e => e.stopPropagation()}>
              {sortOpts.map(o => (
                <button key={o}
                  onClick={() => { setSort(o); setSortOpen(false); }}
                  style={{
                    display: 'block', width: '100%', textAlign: 'left',
                    padding: '8px 12px', fontSize: 11, letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    background: sort === o ? '#111' : 'transparent',
                    color: sort === o ? 'var(--paper)' : '#111',
                  }}
                >{o}</button>
              ))}
            </div>
          )}
        </div>
        <div className="view-toggle">
          {/* visual indicator */}
          <span style={{ alignSelf: 'center', color: '#8a8a85', marginRight: 8 }}>VIEW</span>
          <button className={density==='sparse'?'on':''} onClick={() => window.dispatchEvent(new CustomEvent('set-density',{detail:'sparse'}))}>SPARSE</button>
          <button className={density==='dense'?'on':''} onClick={() => window.dispatchEvent(new CustomEvent('set-density',{detail:'dense'}))}>DENSE</button>
          <button className={density==='list'?'on':''} onClick={() => window.dispatchEvent(new CustomEvent('set-density',{detail:'list'}))}>LIST</button>
        </div>
      </div>

      <ItemsGrid items={sorted} density={density} cardLayout={cardLayout} onPick={(it) => setRoute({ name: 'detail', id: it.id })} />
    </React.Fragment>
  );
}

function ItemsGrid({ items, density, cardLayout, onPick }) {
  const cls = `grid ${density} cards-${cardLayout}`;
  if (density === 'list') {
    return (
      <div className="grid list">
        <div style={{ display: 'grid', gridTemplateColumns: '80px 1.5fr 1fr 1fr 1fr 100px', gap: 24, padding: '10px 0', borderBottom: '1px solid #111', fontSize: 10, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#8a8a85' }}>
          <span></span><span>NAME</span><span>TYPE</span><span>DIMENSIONS</span><span>SIZE</span><span style={{ textAlign: 'right' }}>DATE</span>
        </div>
        {items.map(it => (
          <div key={it.id} className="item" onClick={() => onPick(it)}>
            <div className="frame" style={{ color: '#111' }}><window.Art name={it.art} /></div>
            <div className="fname">{it.name}</div>
            <div className="type-tag mono-mute">{it.type.toUpperCase()}</div>
            <div className="mono-mute">{it.dim || '—'}</div>
            <div className="mono-mute">{it.size}</div>
            <div className="mono-mute" style={{ textAlign: 'right' }}>{it.date}</div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className={cls}>
      {items.map(it => <ItemCard key={it.id} it={it} onClick={() => onPick(it)} />)}
    </div>
  );
}

function ItemCard({ it, onClick }) {
  return (
    <div className="item" onClick={onClick}>
      <div className="frame" style={{ color: '#111' }}>
        <window.Art name={it.art} />
      </div>
      <div className="meta">
        <div className="fname">{it.name}</div>
        <div className="row2">
          <span className="dim">{it.type.toUpperCase()} {it.dim ? '· ' + it.dim : ''}</span>
          <span className="date">{it.date}</span>
        </div>
        <div className="row2" style={{ marginTop: 2 }}>
          <span style={{ color: '#8a8a85' }}>{it.size}</span>
          <span></span>
        </div>
      </div>
    </div>
  );
}

// =========================================================
// DETAIL VIEW
// =========================================================
function DetailView({ item, data, setRoute }) {
  const [zoom, setZoom] = useS(100);
  const [editing, setEditing] = useS(false);
  if (!item) return <div className="empty"><p>Item not found.</p></div>;
  const coll = data.collections.find(c => c.id === item.coll);
  return (
    <React.Fragment>
      <div style={{ paddingTop: 8, paddingBottom: 24 }}>
        <button className="back-link" onClick={() => setRoute({ name: 'grid' })}>← ALL ITEMS</button>
      </div>
      <div className="rule"></div>
      <div className="detail">
        <div>
          <div className="viewer">
            <div style={{ transform: `scale(${zoom/100})`, transformOrigin: 'center', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#111' }}>
              <window.Art name={item.art} s={1.4} />
            </div>
          </div>
          <div className="zoom">
            <button onClick={() => setZoom(z => Math.max(20, z-10))}>−</button>
            <span style={{ minWidth: 56, textAlign: 'center' }}>{zoom}%</span>
            <button onClick={() => setZoom(z => Math.min(400, z+10))}>+</button>
          </div>
        </div>

        <aside className="info">
          <div className="actions">
            <button className="btn">EDIT INFO</button>
            <button className="btn">DELETE</button>
          </div>
          <h2>{item.name}</h2>
          <dl className="kv">
            <dt>TYPE</dt><dd>{item.type.toUpperCase()}</dd>
            {item.dim && <React.Fragment><dt>DIMENSIONS</dt><dd>{item.dim}</dd></React.Fragment>}
            <dt>SIZE</dt><dd>{item.size}</dd>
            <dt>ADDED</dt><dd>{item.dateFull}</dd>
            <dt>URL</dt><dd style={{ wordBreak: 'break-all' }}>link-collector://item/{item.id}</dd>
          </dl>

          <div className="rule"></div>

          <div className="section-h">TAGS</div>
          <div className="tag-row">
            {item.tags.map(t => <span key={t} className="tag">{t.toUpperCase()}</span>)}
            <span className="tag" style={{ borderStyle: 'dashed' }}>+ ADD</span>
          </div>

          <div className="section-h">NOTES</div>
          <div className="notebox">
            {item.note ? item.note.split('\n').map((l,i) => <div key={i}>{l}</div>) : <span style={{ color: '#8a8a85' }}>// no notes</span>}
          </div>

          <div className="rule"></div>

          <div className="section-h">COLLECTIONS</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => coll && setRoute({ name: 'collection', id: coll.id })}>
              <span style={{ width: 10, height: 10, background: '#111' }}></span>
              <span style={{ letterSpacing: '0.06em', textTransform: 'uppercase' }}>{coll ? coll.name : '—'}</span>
            </div>
            <span className="mono-mute">{coll ? coll.date : ''}</span>
          </div>
        </aside>
      </div>
    </React.Fragment>
  );
}

// =========================================================
// COLLECTIONS LIST
// =========================================================
function CollectionsView({ data, setRoute }) {
  const [tab, setTab] = useS('all');
  const list = data.collections.filter(c => tab === 'all' ? true : tab === 'public' ? c.public : !c.public);
  return (
    <React.Fragment>
      <div className="metabar">
        <div className="count">{data.collections.length.toString().padStart(3,' ')} COLLECTIONS</div>
        <div className="sort">SORTED BY UPDATED ▼</div>
        <div className="view-toggle">
          <span style={{ alignSelf: 'center', color: '#8a8a85', marginRight: 8 }}>SHOW</span>
          <button className={tab==='all'?'on':''} onClick={() => setTab('all')}>ALL</button>
          <button className={tab==='private'?'on':''} onClick={() => setTab('private')}>PRIVATE</button>
          <button className={tab==='public'?'on':''} onClick={() => setTab('public')}>PUBLIC</button>
        </div>
      </div>

      <div className="coll-grid">
        {list.map(c => (
          <div key={c.id} className="coll-card" onClick={() => setRoute({ name: 'collection', id: c.id })}>
            <div className="ttl">{c.name}</div>
            <div className="num">{String(c.items).padStart(2,'0')} items</div>
            <div className="preview">
              {data.items.filter(i => i.coll === c.id).slice(0,4).map((it,i) => (
                <div key={i} className="pv" style={{ color: '#111' }}><window.Art name={it.art} /></div>
              ))}
              {Array.from({length: Math.max(0, 4 - data.items.filter(i => i.coll === c.id).length)}).map((_,i) => (
                <div key={'e'+i} className="pv" style={{ border: '1px dashed #11111133' }}></div>
              ))}
            </div>
            <div className="footer-row">
              <span className="public-pill">
                <span className="pdot" style={{ background: c.public ? '#111' : 'transparent', border: c.public ? 'none' : '1px solid #111' }}></span>
                {c.public ? 'PUBLIC' : 'PRIVATE'}
              </span>
              <span>{c.date}</span>
            </div>
          </div>
        ))}
        {/* new collection card */}
        <div className="coll-card" style={{ borderStyle: 'dashed', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', cursor: 'pointer' }}>
          <div>
            <div style={{ fontSize: 28, marginBottom: 6 }}>+</div>
            <div className="mono-mute">NEW COLLECTION</div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}

// =========================================================
// COLLECTION DETAIL
// =========================================================
function CollectionDetail({ coll, data, setRoute, density, cardLayout }) {
  if (!coll) return null;
  const items = data.items.filter(i => i.coll === coll.id);
  return (
    <React.Fragment>
      <div style={{ paddingTop: 8, paddingBottom: 24 }}>
        <button className="back-link" onClick={() => setRoute({ name: 'collections' })}>← COLLECTIONS</button>
      </div>
      <div className="rule"></div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 56, padding: '32px 0 28px' }}>
        <div>
          <div className="mono-mute" style={{ marginBottom: 8 }}>COLLECTION · {coll.public ? 'PUBLIC' : 'PRIVATE'}</div>
          <h1 style={{ margin: 0, fontSize: 36, fontWeight: 500, letterSpacing: '-0.01em' }}>{coll.name}</h1>
          <p style={{ marginTop: 12, maxWidth: '56ch', lineHeight: 1.7 }}>{coll.desc}</p>
        </div>
        <div className="kv" style={{ alignSelf: 'end' }}>
          <dt>ITEMS</dt><dd>{coll.items}</dd>
          <dt>STARTED</dt><dd>JAN 12, 2025</dd>
          <dt>UPDATED</dt><dd>{coll.date}</dd>
          <dt>URL</dt><dd>link-collector://c/{coll.id}</dd>
        </div>
      </div>
      <div className="rule dash"></div>

      <div className="metabar">
        <div className="count">{String(items.length).padStart(3,' ')} ITEMS</div>
        <div className="sort">SORTED BY DATE ADDED ▼</div>
        <div className="view-toggle">
          <button className="btn" style={{ padding: '6px 10px' }}>+ ADD ITEM</button>
          <button className="btn" style={{ padding: '6px 10px' }}>SHARE</button>
        </div>
      </div>

      <ItemsGrid items={items} density={density} cardLayout={cardLayout} onPick={(it) => setRoute({ name: 'detail', id: it.id })} />
    </React.Fragment>
  );
}

// =========================================================
// UPLOAD MODAL
// =========================================================
function UploadModal({ open, onClose, data }) {
  const [step, setStep] = useS(1); // 1 = drop, 2 = metadata
  const [name, setName] = useS('');
  const [coll, setColl] = useS('research');
  const [tags, setTags] = useS('');

  useE(() => { if (!open) { setStep(1); setName(''); setTags(''); } }, [open]);

  if (!open) return null;
  return (
    <div className="modal-scrim" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-x" onClick={onClose}>×</button>
        <div className="mono-mute">STEP {step} OF 2</div>
        <h3>{step === 1 ? 'Add Item' : 'Describe Item'}</h3>
        <div className="sub">{step === 1 ? 'Image, text, file, or paste a URL.' : 'A few details before it goes in.'}</div>

        {step === 1 && (
          <React.Fragment>
            <div className="dropzone" onClick={() => setStep(2)}>
              <div className="big-plus">+</div>
              <div>DROP A FILE HERE</div>
              <div className="mono-mute" style={{ color: '#8a8a85' }}>or click to browse</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0 6px' }}>
              <span style={{ flex: 1, height: 1, background: '#11111133' }}></span>
              <span className="mono-mute">OR PASTE URL</span>
              <span style={{ flex: 1, height: 1, background: '#11111133' }}></span>
            </div>
            <input className="input" placeholder="https://…" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 22 }}>
              <span className="mono-mute">SUPPORTED: PNG · JPG · GIF · TXT · MD · PDF · URL</span>
              <button className="btn lg" onClick={() => setStep(2)}>NEXT ▸</button>
            </div>
          </React.Fragment>
        )}

        {step === 2 && (
          <React.Fragment>
            <div className="fieldrow"><label>NAME</label><input className="input" value={name || 'untitled_001.png'} onChange={e => setName(e.target.value)} /></div>
            <div className="fieldrow"><label>COLLECTION</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {data.collections.map(c => (
                  <button key={c.id} className={'tag ' + (coll===c.id?'on':'')} onClick={() => setColl(c.id)}>{c.name}</button>
                ))}
              </div>
            </div>
            <div className="fieldrow"><label>TAGS · COMMA SEPARATED</label><input className="input" value={tags} onChange={e => setTags(e.target.value)} placeholder="data, plot, wireframe" /></div>
            <div className="fieldrow"><label>NOTES · OPTIONAL</label>
              <textarea className="input" rows="3" placeholder="A line or two."></textarea>
            </div>
            <div className="fieldrow" style={{ marginTop: 12 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, textTransform: 'none', letterSpacing: 0, fontSize: 12 }}>
                <input type="checkbox" /> Make item public when collection is public
              </label>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 22, gap: 12 }}>
              <button className="btn ghost" onClick={() => setStep(1)}>◂ BACK</button>
              <button className="btn lg" onClick={onClose}>SAVE TO ARCHIVE</button>
            </div>
          </React.Fragment>
        )}
      </div>
    </div>
  );
}

// =========================================================
// SEARCH + FILTER
// =========================================================
function SearchView({ data, density, cardLayout, setRoute }) {
  const [q, setQ] = useS('');
  const [types, setTypes] = useS(new Set());
  const [activeTags, setActiveTags] = useS(new Set());
  const [coll, setColl] = useS(null);

  const allTags = useM(() => {
    const s = new Set();
    data.items.forEach(i => i.tags.forEach(t => s.add(t)));
    return [...s].sort();
  }, [data]);

  const results = useM(() => {
    return data.items.filter(i => {
      if (q && !(i.name.toLowerCase().includes(q.toLowerCase()) || i.tags.join(' ').toLowerCase().includes(q.toLowerCase()))) return false;
      if (types.size && !types.has(i.type)) return false;
      if (activeTags.size && !i.tags.some(t => activeTags.has(t))) return false;
      if (coll && i.coll !== coll) return false;
      return true;
    });
  }, [q, types, activeTags, coll, data]);

  const toggle = (set, setter, v) => {
    const n = new Set(set);
    if (n.has(v)) n.delete(v); else n.add(v);
    setter(n);
  };

  return (
    <React.Fragment>
      <div className="page-h" style={{ marginTop: 8 }}>
        <span>Search</span>
        <span className="crumb">/ {results.length} OF {data.items.length} ITEMS</span>
      </div>
      <div className="search-bar">
        <span className="prompt">{'>'}</span>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="search archive…" autoFocus />
        <span className="prompt blink"></span>
      </div>

      <div className="filters">
        <div className="filter-group">
          <h4><span>TYPE</span><span className="mono-mute">{types.size} ACTIVE</span></h4>
          <div className="opts">
            {['image','text','file'].map(t => (
              <button key={t} className={'tag ' + (types.has(t)?'on':'')} onClick={() => toggle(types, setTypes, t)}>{t.toUpperCase()}</button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <h4><span>TAGS</span><span className="mono-mute">{activeTags.size} ACTIVE</span></h4>
          <div className="opts">
            {allTags.slice(0,14).map(t => (
              <button key={t} className={'tag ' + (activeTags.has(t)?'on':'')} onClick={() => toggle(activeTags, setActiveTags, t)}>{t.toUpperCase()}</button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <h4><span>COLLECTION</span><span className="mono-mute">{coll ? '1 ACTIVE' : '—'}</span></h4>
          <div className="opts">
            {data.collections.slice(0,6).map(c => (
              <button key={c.id} className={'tag ' + (coll===c.id?'on':'')} onClick={() => setColl(coll===c.id?null:c.id)}>{c.name.toUpperCase()}</button>
            ))}
          </div>
        </div>
      </div>

      <ItemsGrid items={results.slice(0, 24)} density={density} cardLayout={cardLayout} onPick={(it) => setRoute({ name: 'detail', id: it.id })} />
    </React.Fragment>
  );
}

// =========================================================
// PROFILE
// =========================================================
function ProfileView({ data, setRoute }) {
  const u = data.user;
  return (
    <React.Fragment>
      <div className="page-h" style={{ marginTop: 8 }}>
        <span>Profile</span>
        <span className="crumb">· {u.handle}</span>
      </div>
      <div className="rule dash"></div>

      <div className="profile-head">
        <div className="avatar">
          <window.Art name="dotcircle" />
        </div>
        <div>
          <h1>{u.name}</h1>
          <div className="handle">{u.handle} · JOINED {u.joined}</div>
          <p>{u.bio}</p>
          <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
            <button className="btn">EDIT PROFILE</button>
            <button className="btn">EXPORT ARCHIVE</button>
            <button className="btn ghost">SETTINGS</button>
          </div>
        </div>
        <div className="profile-stats">
          <div className="s"><span className="mono-mute">ITEMS</span><span className="v">{u.itemCount}</span></div>
          <div className="s"><span className="mono-mute">COLLECTIONS</span><span className="v">{u.collCount}</span></div>
          <div className="s"><span className="mono-mute">PUBLIC</span><span className="v">{data.collections.filter(c => c.public).length}</span></div>
          <div className="s"><span className="mono-mute">FOLLOWING</span><span className="v">12</span></div>
        </div>
      </div>

      <div className="rule"></div>
      <div className="metabar"><div className="count" style={{ fontSize: 22 }}>PUBLIC COLLECTIONS</div><div></div><div></div></div>
      <div className="coll-grid">
        {data.collections.filter(c => c.public).map(c => (
          <div key={c.id} className="coll-card" onClick={() => setRoute({ name: 'collection', id: c.id })}>
            <div className="ttl">{c.name}</div>
            <div className="num">{String(c.items).padStart(2,'0')} items</div>
            <div className="preview">
              {data.items.filter(i => i.coll === c.id).slice(0,4).map((it,i) => (
                <div key={i} className="pv" style={{ color: '#111' }}><window.Art name={it.art} /></div>
              ))}
            </div>
            <div className="footer-row">
              <span className="public-pill"><span className="pdot"></span> PUBLIC</span>
              <span>{c.date}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="spacer-l"></div>

      <div className="rule"></div>
      <div className="metabar"><div className="count" style={{ fontSize: 22 }}>RECENT ACTIVITY</div><div></div><div></div></div>
      <div style={{ fontSize: 12, lineHeight: 2.2, fontFamily: 'var(--font-mono)' }}>
        {[
          ['MAY 24', 'ADDED  plot_01.png', 'TO research'],
          ['MAY 23', 'ADDED  quote_safer.txt', 'TO reading'],
          ['MAY 22', 'TAGGED structure_02.png', 'WITH diagram, system'],
          ['MAY 21', 'CREATED COLLECTION', 'Print'],
          ['MAY 20', 'MADE PUBLIC', 'Type Specimens'],
          ['MAY 18', 'IMPORTED', '14 items from /pdp11_handbook.pdf'],
          ['MAY 17', 'ADDED  font_sample.png', 'TO type'],
        ].map((r,i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '90px 1fr 1fr', gap: 24, borderBottom: '1px dashed #11111122', padding: '8px 0', alignItems: 'center' }}>
            <span className="mono-mute">{r[0]}</span><span>{r[1]}</span><span style={{ color: '#8a8a85' }}>{r[2]}</span>
          </div>
        ))}
      </div>
    </React.Fragment>
  );
}

// =========================================================
// EMPTY STATE (new user)
// =========================================================
function EmptyState({ onAdd, exit }) {
  return (
    <div style={{ padding: '40px 0' }}>
      <div className="metabar">
        <div className="count">000 ITEMS</div>
        <div className="sort" style={{ color: '#8a8a85' }}>NOTHING TO SORT YET</div>
        <div></div>
      </div>
      <div className="empty">
        <pre className="ascii">{`
+--------------------+
|                    |
|        .  .        |
|       .    .       |
|      .      .      |
|     .  EMPTY .     |
|    .  ARCHIVE .    |
|   .            .   |
|  .              .  |
|                    |
+--------------------+
`}</pre>
        <h2>Nothing here yet — just paper and a margin.</h2>
        <p>Start with one image, one quote, one fragment. The archive grows item by item. Drop a file, paste a URL, or import a folder.</p>
        <div className="actions">
          <button className="btn lg" onClick={onAdd}>+ ADD FIRST ITEM</button>
          <button className="btn lg ghost" onClick={exit}>BROWSE EXAMPLES</button>
        </div>
        <div className="mono-mute" style={{ marginTop: 12 }}>OR HIT  ⌘N  TO CREATE</div>
      </div>
    </div>
  );
}

Object.assign(window, {
  GridView, DetailView, CollectionsView, CollectionDetail,
  UploadModal, SearchView, ProfileView, EmptyState,
});
