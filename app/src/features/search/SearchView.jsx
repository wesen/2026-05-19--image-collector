import { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGetItemsQuery, useGetCollectionsQuery } from '../../api/apiSlice';
import ItemsGrid from '../items/ItemsGrid';

export default function SearchView() {
  const navigate = useNavigate();
  const { data: itemsData, isLoading } = useGetItemsQuery();
  const { data: collData } = useGetCollectionsQuery();
  const [q, setQ] = useState('');
  const [types, setTypes] = useState(new Set());
  const [activeTags, setActiveTags] = useState(new Set());
  const [coll, setColl] = useState(null);

  const items = itemsData?.items ?? [];
  const collections = collData?.collections ?? [];

  const allTags = useMemo(() => {
    const s = new Set();
    items.forEach(i => i.tags.forEach(t => s.add(t)));
    return [...s].sort();
  }, [items]);

  const results = useMemo(() => {
    return items.filter(i => {
      if (q && !(i.name.toLowerCase().includes(q.toLowerCase()) || i.tags.join(' ').toLowerCase().includes(q.toLowerCase()))) return false;
      if (types.size && !types.has(i.type)) return false;
      if (activeTags.size && !i.tags.some(t => activeTags.has(t))) return false;
      if (coll && i.coll !== coll) return false;
      return true;
    });
  }, [q, types, activeTags, coll, items]);

  const toggle = useCallback((set, setter, v) => {
    const n = new Set(set);
    if (n.has(v)) n.delete(v); else n.add(v);
    setter(n);
  }, []);

  if (isLoading) return <div className="label" style={{ padding: '40px 0' }}>LOADING…</div>;

  return (
    <>
      <div className="metabar">
        <div className="count">{String(results.length).padStart(3,'0')} <span className="label" style={{ fontSize: 'var(--a)' }}>of {items.length}</span></div>
        <div></div><div></div>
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
            {collections.slice(0,6).map(c => (
              <button key={c.id} className={'tag ' + (coll===c.id?'on':'')} onClick={() => setColl(coll===c.id?null:c.id)}>{c.name.toUpperCase()}</button>
            ))}
          </div>
        </div>
      </div>

      <ItemsGrid items={results.slice(0, 24)} />
    </>
  );
}
