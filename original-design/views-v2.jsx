// Views v2 — all eight screens, programme-strict.
// Every line of type is BODY (a/lower/ink) · LABEL (a/UPPER/mute) ·
// CAPTION (a/UPPER/ink) · or DISPLAY (b/lower/ink, one per page).
const { useState: uS2, useEffect: uE2, useMemo: uM2 } = React;

// -------- shared: ItemsGrid --------
function ItemsGridV2({ items, density, cardLayout, onPick }) {
  if (density === 'list') {
    return (
      <div className="grid list">
        <div className="list-head">
          <span></span>
          <span className="label">NAME</span>
          <span className="label">TYPE</span>
          <span className="label">DIMENSIONS</span>
          <span className="label">SIZE</span>
          <span className="label list-cell-right">DATE</span>
        </div>
        {items.map(it => (
          <div key={it.id} className="item" onClick={() => onPick(it)}>
            <div className="frame"><window.Art name={it.art} /></div>
            <div className="meta">
              <div className="name">{it.name}</div>
              <div className="sub">
                <span className="label">{it.type.toUpperCase()}</span>
                <span className="label">{it.dim || '—'}</span>
                <span className="label">{it.size}</span>
                <span className="caption list-cell-right">{it.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className={`grid ${density} cards-${cardLayout}`}>
      {items.map(it => (
        <div key={it.id} className="item" onClick={() => onPick(it)}>
          <div className="frame"><window.Art name={it.art} /></div>
          <div className="meta">
            <div className="name">{it.name}</div>
            <div className="sub">
              <span>{it.type.toUpperCase()}{it.dim ? ' · ' + it.dim : ''}</span>
              <span className="date">{it.date}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// -------- GRID --------
function GridViewV2({ data, density, cardLayout, setRoute }) {
  const [sort, setSort] = uS2('date added');
  const [open, setOpen] = uS2(false);
  const sortOpts = ['date added', 'name (a→z)', 'type', 'size', 'random'];
  const sorted = uM2(() => {
    const list = [...data.featured];
    if (sort === 'name (a→z)') list.sort((a,b) => a.name.localeCompare(b.name));
    else if (sort === 'type') list.sort((a,b) => a.type.localeCompare(b.type));
    else if (sort === 'size') list.sort((a,b) => (a.size||'').localeCompare(b.size||''));
    else if (sort === 'random') list.sort(() => Math.random() - 0.5);
    return list;
  }, [sort, data]);

  return (
    <React.Fragment>
      <div className="metabar">
        <div className="count">{String(data.items.length).padStart(3,'0')} items</div>
        <div className="sort" onClick={() => setOpen(o => !o)}>
          <span className="label">SORTED BY {sort.toUpperCase()}</span>
          <span className="label">▼</span>
          {open && (
            <div className="dropdown" onClick={e => e.stopPropagation()}>
              {sortOpts.map(o => (
                <button key={o} className={'label ' + (sort===o?'on':'')} onClick={() => { setSort(o); setOpen(false); }}>{o.toUpperCase()}</button>
              ))}
            </div>
          )}
        </div>
        <div className="view-toggle">
          <span className="label" style={{ alignSelf: 'center', marginRight: 4 }}>VIEW</span>
          <button className={'label ' + (density==='sparse'?'on':'')} onClick={() => window.dispatchEvent(new CustomEvent('set-density',{detail:'sparse'}))}>SPARSE</button>
          <button className={'label ' + (density==='dense'?'on':'')} onClick={() => window.dispatchEvent(new CustomEvent('set-density',{detail:'dense'}))}>DENSE</button>
          <button className={'label ' + (density==='list'?'on':'')} onClick={() => window.dispatchEvent(new CustomEvent('set-density',{detail:'list'}))}>LIST</button>
        </div>
      </div>
      <ItemsGridV2 items={sorted} density={density} cardLayout={cardLayout} onPick={(it) => setRoute({ name: 'detail', id: it.id })} />
    </React.Fragment>
  );
}

// -------- DETAIL --------
function DetailViewV2({ item, data, setRoute }) {
  const [zoom, setZoom] = uS2(100);
  if (!item) return null;
  const coll = data.collections.find(c => c.id === item.coll);
  return (
    <React.Fragment>
      <button className="back label" onClick={() => setRoute({ name: 'grid' })}>← ALL ITEMS</button>
      <div className="rule"></div>
      <div className="detail">
        <div>
          <div className="viewer">
            <div style={{ transform: `scale(${zoom/100})`, transformOrigin: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <window.Art name={item.art} s={1.4} />
            </div>
          </div>
          <div className="zoom">
            <button className="label" onClick={() => setZoom(z => Math.max(20, z-10))}>−</button>
            <span className="label" style={{ minWidth: 56, textAlign: 'center' }}>{zoom}%</span>
            <button className="label" onClick={() => setZoom(z => Math.min(400, z+10))}>+</button>
          </div>
        </div>

        <aside className="info">
          <div className="actions">
            <button className="btn">EDIT INFO</button>
            <button className="btn">DELETE</button>
          </div>
          <div className="label">ITEM</div>
          <h2 className="display">{item.name}</h2>
          <dl className="kv">
            <dt>TYPE</dt><dd>{item.type}</dd>
            {item.dim && <React.Fragment><dt>DIMENSIONS</dt><dd>{item.dim}</dd></React.Fragment>}
            <dt>SIZE</dt><dd>{item.size}</dd>
            <dt>ADDED</dt><dd>{item.dateFull}</dd>
            <dt>URL</dt><dd style={{ wordBreak: 'break-all' }}>link-collector://item/{item.id}</dd>
          </dl>

          <div className="rule"></div>

          <div className="label">TAGS</div>
          <div className="tag-row">
            {item.tags.map(t => <span key={t} className="tag">{t.toUpperCase()}</span>)}
            <span className="tag dashed">+ ADD</span>
          </div>

          <div className="label">NOTES</div>
          <div className="notebox">
            {item.note ? item.note.split('\n').map((l,i) => <div key={i}>{l}</div>) : <span className="label">// no notes</span>}
          </div>

          <div className="rule"></div>

          <div className="label">COLLECTION</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="hstack" style={{ cursor: 'pointer' }} onClick={() => coll && setRoute({ name: 'collection', id: coll.id })}>
              <span style={{ width: 10, height: 10, background: '#111', display: 'inline-block' }}></span>
              <span className="caption">{coll ? coll.name.toUpperCase() : '—'}</span>
            </span>
            <span className="label">{coll ? coll.date : ''}</span>
          </div>
        </aside>
      </div>
    </React.Fragment>
  );
}

// -------- COLLECTIONS LIST --------
function CollectionsViewV2({ data, setRoute }) {
  const [tab, setTab] = uS2('all');
  const list = data.collections.filter(c => tab === 'all' ? true : tab === 'public' ? c.public : !c.public);
  return (
    <React.Fragment>
      <div className="metabar">
        <div className="count">{String(data.collections.length).padStart(3,'0')} collections</div>
        <div className="sort"><span className="label">SORTED BY UPDATED</span> <span className="label">▼</span></div>
        <div className="view-toggle">
          <span className="label" style={{ alignSelf: 'center', marginRight: 4 }}>SHOW</span>
          <button className={'label ' + (tab==='all'?'on':'')} onClick={() => setTab('all')}>ALL</button>
          <button className={'label ' + (tab==='private'?'on':'')} onClick={() => setTab('private')}>PRIVATE</button>
          <button className={'label ' + (tab==='public'?'on':'')} onClick={() => setTab('public')}>PUBLIC</button>
        </div>
      </div>

      <div className="coll-grid">
        {list.map(c => (
          <div key={c.id} className="coll-card" onClick={() => setRoute({ name: 'collection', id: c.id })}>
            <div className="ttl">{c.name.toLowerCase()}</div>
            <div className="num">{String(c.items).padStart(2,'0')} ITEMS</div>
            <div className="preview">
              {data.items.filter(i => i.coll === c.id).slice(0,4).map((it,i) => (
                <div key={i} className="pv"><window.Art name={it.art} /></div>
              ))}
              {Array.from({length: Math.max(0, 4 - data.items.filter(i => i.coll === c.id).length)}).map((_,i) => (
                <div key={'e'+i} className="pv" style={{ border: '1px dashed #11111133' }}></div>
              ))}
            </div>
            <div className="footer-row">
              <span className={c.public ? 'caption' : 'label'}>{c.public ? 'PUBLIC' : 'PRIVATE'}</span>
              <span className="label">{c.date}</span>
            </div>
          </div>
        ))}
        <div className="coll-card dashed">
          <div>
            <div className="display" style={{ marginBottom: 8 }}>+</div>
            <div className="label">NEW COLLECTION</div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}

// -------- COLLECTION DETAIL --------
function CollectionDetailV2({ coll, data, setRoute, density, cardLayout }) {
  if (!coll) return null;
  const items = data.items.filter(i => i.coll === coll.id);
  return (
    <React.Fragment>
      <button className="back label" onClick={() => setRoute({ name: 'collections' })}>← COLLECTIONS</button>
      <div className="rule"></div>

      <div className="coll-head">
        <div>
          <div className="label" style={{ marginBottom: 8 }}>COLLECTION · {coll.public ? 'PUBLIC' : 'PRIVATE'}</div>
          <h1 className="display">{coll.name.toLowerCase()}</h1>
          <p>{coll.desc}</p>
        </div>
        <dl className="kv">
          <dt>ITEMS</dt><dd>{coll.items}</dd>
          <dt>STARTED</dt><dd>jan 12, 2025</dd>
          <dt>UPDATED</dt><dd>{coll.date.toLowerCase()}</dd>
          <dt>URL</dt><dd>link-collector://c/{coll.id}</dd>
        </dl>
      </div>
      <div className="rule d"></div>

      <div className="metabar">
        <div className="count">{String(items.length).padStart(3,'0')} items</div>
        <div className="sort"><span className="label">SORTED BY DATE ADDED</span> <span className="label">▼</span></div>
        <div className="view-toggle">
          <button className="btn">+ ADD ITEM</button>
          <button className="btn">SHARE</button>
        </div>
      </div>

      <ItemsGridV2 items={items} density={density} cardLayout={cardLayout} onPick={(it) => setRoute({ name: 'detail', id: it.id })} />
    </React.Fragment>
  );
}

// -------- UPLOAD MODAL --------
function UploadModalV2({ open, onClose, data }) {
  const [step, setStep] = uS2(1);
  const [name, setName] = uS2('');
  const [coll, setColl] = uS2('research');
  const [tags, setTags] = uS2('');

  uE2(() => { if (!open) { setStep(1); setName(''); setTags(''); } }, [open]);

  if (!open) return null;
  return (
    <div className="modal-scrim" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-x label" onClick={onClose}>×</button>
        <div className="label">STEP {step} OF 2</div>
        <h3 className="display">{step === 1 ? 'add item' : 'describe item'}</h3>
        <div className="sub">{step === 1 ? 'image, text, file, or paste a url.' : 'a few details before it goes in.'}</div>

        {step === 1 && (
          <React.Fragment>
            <div className="dropzone" onClick={() => setStep(2)}>
              <div className="display">+</div>
              <div className="label">DROP A FILE HERE</div>
              <div className="label" style={{ color: '#8a8a85' }}>OR CLICK TO BROWSE</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0 6px' }}>
              <span style={{ flex: 1, height: 1, background: '#11111133' }}></span>
              <span className="label">OR PASTE URL</span>
              <span style={{ flex: 1, height: 1, background: '#11111133' }}></span>
            </div>
            <input className="input" placeholder="https://…" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 24 }}>
              <span className="label">SUPPORTED · PNG · JPG · GIF · TXT · MD · PDF · URL</span>
              <button className="btn" onClick={() => setStep(2)}>NEXT ▸</button>
            </div>
          </React.Fragment>
        )}

        {step === 2 && (
          <React.Fragment>
            <div className="fieldrow"><label>NAME</label><input className="input" value={name || 'untitled_001.png'} onChange={e => setName(e.target.value)} /></div>
            <div className="fieldrow"><label>COLLECTION</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {data.collections.map(c => (
                  <button key={c.id} className={'tag ' + (coll===c.id?'on':'')} onClick={() => setColl(c.id)}>{c.name.toUpperCase()}</button>
                ))}
              </div>
            </div>
            <div className="fieldrow"><label>TAGS · COMMA SEPARATED</label><input className="input" value={tags} onChange={e => setTags(e.target.value)} placeholder="data, plot, wireframe" /></div>
            <div className="fieldrow"><label>NOTES · OPTIONAL</label>
              <textarea className="input" rows="3" placeholder="a line or two." style={{ resize: 'vertical' }}></textarea>
            </div>
            <div className="fieldrow" style={{ marginTop: 16 }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                <input type="checkbox" /> MAKE PUBLIC WHEN COLLECTION IS PUBLIC
              </label>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24, gap: 12 }}>
              <button className="btn ghost" onClick={() => setStep(1)}>◂ BACK</button>
              <button className="btn" onClick={onClose}>SAVE TO ARCHIVE</button>
            </div>
          </React.Fragment>
        )}
      </div>
    </div>
  );
}

// -------- SEARCH --------
function SearchViewV2({ data, density, cardLayout, setRoute }) {
  const [q, setQ] = uS2('');
  const [types, setTypes] = uS2(new Set());
  const [activeTags, setActiveTags] = uS2(new Set());
  const [coll, setColl] = uS2(null);

  const allTags = uM2(() => {
    const s = new Set();
    data.items.forEach(i => i.tags.forEach(t => s.add(t)));
    return [...s].sort();
  }, [data]);

  const results = uM2(() => {
    return data.items.filter(i => {
      if (q && !(i.name.toLowerCase().includes(q.toLowerCase()) || i.tags.join(' ').toLowerCase().includes(q.toLowerCase()))) return false;
      if (types.size && !types.has(i.type)) return false;
      if (activeTags.size && !i.tags.some(t => activeTags.has(t))) return false;
      if (coll && i.coll !== coll) return false;
      return true;
    });
  }, [q, types, activeTags, coll, data]);

  const toggle = (set, setter, v) => {
    const n = new Set(set); if (n.has(v)) n.delete(v); else n.add(v); setter(n);
  };

  return (
    <React.Fragment>
      <div className="metabar">
        <div className="count">{String(results.length).padStart(3,'0')} <span className="label" style={{ fontSize: 'var(--a)' }}>of {data.items.length}</span></div>
        <div></div>
        <div></div>
      </div>
      <div className="search-bar">
        <span className="prompt">&gt;</span>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="search archive…" autoFocus />
        <span className="prompt blink"></span>
      </div>

      <div className="filters">
        <div className="filter-group">
          <h4><span>TYPE</span><span>{types.size} ACTIVE</span></h4>
          <div className="opts">
            {['image','text','file'].map(t => (
              <button key={t} className={'tag ' + (types.has(t)?'on':'')} onClick={() => toggle(types, setTypes, t)}>{t.toUpperCase()}</button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <h4><span>TAGS</span><span>{activeTags.size} ACTIVE</span></h4>
          <div className="opts">
            {allTags.slice(0,14).map(t => (
              <button key={t} className={'tag ' + (activeTags.has(t)?'on':'')} onClick={() => toggle(activeTags, setActiveTags, t)}>{t.toUpperCase()}</button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <h4><span>COLLECTION</span><span>{coll ? '1 ACTIVE' : '—'}</span></h4>
          <div className="opts">
            {data.collections.slice(0,6).map(c => (
              <button key={c.id} className={'tag ' + (coll===c.id?'on':'')} onClick={() => setColl(coll===c.id?null:c.id)}>{c.name.toUpperCase()}</button>
            ))}
          </div>
        </div>
      </div>

      <ItemsGridV2 items={results.slice(0, 24)} density={density} cardLayout={cardLayout} onPick={(it) => setRoute({ name: 'detail', id: it.id })} />
    </React.Fragment>
  );
}

// -------- PROFILE --------
function ProfileViewV2({ data, setRoute }) {
  const u = data.user;
  return (
    <React.Fragment>
      <div className="rule d"></div>

      <div className="profile-head">
        <div className="avatar"><window.Art name="dotcircle" /></div>
        <div>
          <div className="label" style={{ marginBottom: 6 }}>USER</div>
          <h1 className="display">{u.name.toLowerCase()}</h1>
          <div className="handle">{u.handle} · JOINED {u.joined}</div>
          <p>{u.bio}</p>
          <div style={{ display: 'flex', gap: 8, marginTop: 24 }}>
            <button className="btn">EDIT PROFILE</button>
            <button className="btn">EXPORT ARCHIVE</button>
            <button className="btn ghost">SETTINGS</button>
          </div>
        </div>
        <dl className="profile-stats">
          <div className="s"><span className="k">ITEMS</span><span className="v">{u.itemCount}</span></div>
          <div className="s"><span className="k">COLLECTIONS</span><span className="v">{u.collCount}</span></div>
          <div className="s"><span className="k">PUBLIC</span><span className="v">{data.collections.filter(c => c.public).length}</span></div>
          <div className="s"><span className="k">FOLLOWING</span><span className="v">12</span></div>
        </dl>
      </div>

      <div className="rule"></div>
      <div className="metabar">
        <div className="label">PUBLIC COLLECTIONS</div>
        <div></div><div></div>
      </div>
      <div className="coll-grid">
        {data.collections.filter(c => c.public).map(c => (
          <div key={c.id} className="coll-card" onClick={() => setRoute({ name: 'collection', id: c.id })}>
            <div className="ttl">{c.name.toLowerCase()}</div>
            <div className="num">{String(c.items).padStart(2,'0')} ITEMS</div>
            <div className="preview">
              {data.items.filter(i => i.coll === c.id).slice(0,4).map((it,i) => (
                <div key={i} className="pv"><window.Art name={it.art} /></div>
              ))}
            </div>
            <div className="footer-row">
              <span className="caption">PUBLIC</span>
              <span className="label">{c.date}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: 56 }}></div>
      <div className="rule"></div>
      <div className="metabar">
        <div className="label">RECENT ACTIVITY</div>
        <div></div><div></div>
      </div>
      <div className="activity">
        {[
          ['MAY 24', 'added plot_01.png', 'TO research'],
          ['MAY 23', 'added quote_safer.txt', 'TO reading'],
          ['MAY 22', 'tagged structure_02.png', 'WITH diagram, system'],
          ['MAY 21', 'created collection', 'PRINT'],
          ['MAY 20', 'made public', 'TYPE SPECIMENS'],
          ['MAY 18', 'imported 14 items', 'FROM pdp11_handbook.pdf'],
          ['MAY 17', 'added font_sample.png', 'TO type'],
        ].map((r,i) => (
          <div key={i} className="row">
            <span className="when">{r[0]}</span>
            <span className="what">{r[1]}</span>
            <span className="where">{r[2]}</span>
          </div>
        ))}
      </div>
    </React.Fragment>
  );
}

// -------- EMPTY --------
function EmptyStateV2({ onAdd, exit }) {
  return (
    <React.Fragment>
      <div className="metabar">
        <div className="count">000 items</div>
        <div className="label">— NOTHING TO SORT YET —</div>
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
        <h2 className="display">nothing here yet — just paper and a margin.</h2>
        <p>start with one image, one quote, one fragment. the archive grows item by item. drop a file, paste a url, or import a folder.</p>
        <div className="actions">
          <button className="btn" onClick={onAdd}>+ ADD FIRST ITEM</button>
          <button className="btn ghost" onClick={exit}>BROWSE EXAMPLES</button>
        </div>
        <div className="label">OR HIT ⌘N TO CREATE</div>
      </div>
    </React.Fragment>
  );
}

Object.assign(window, {
  ItemsGridV2,
  GridViewV2, DetailViewV2, CollectionsViewV2, CollectionDetailV2,
  UploadModalV2, SearchViewV2, ProfileViewV2, EmptyStateV2,
});
