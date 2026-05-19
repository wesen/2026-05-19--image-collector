import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGetCollectionsQuery, useGetItemsQuery } from '../../api/apiSlice';
import Art from '../../art';

export default function CollectionsView() {
  const navigate = useNavigate();
  const { data: collData, isLoading } = useGetCollectionsQuery();
  const { data: itemsData } = useGetItemsQuery();
  const [tab, setTab] = useState('all');

  if (isLoading) return <div className="label" style={{ padding: '40px 0' }}>LOADING…</div>;

  const collections = collData?.collections ?? [];
  const items = itemsData?.items ?? [];

  const filtered = collections.filter(c =>
    tab === 'all' ? true : tab === 'public' ? c.public : !c.public
  );

  return (
    <>
      <div className="metabar">
        <div className="count">{String(collections.length).padStart(3,'0')} collections</div>
        <div className="sort"><span className="label">SORTED BY UPDATED</span> <span className="label">▼</span></div>
        <div className="view-toggle">
          <span className="label" style={{ alignSelf: 'center', marginRight: 4 }}>SHOW</span>
          {['all','private','public'].map(t => (
            <button key={t} className={'label ' + (tab===t?'on':'')} onClick={() => setTab(t)}>{t.toUpperCase()}</button>
          ))}
        </div>
      </div>

      <div className="coll-grid">
        {filtered.map(c => {
          const collItems = items.filter(i => i.coll === c.id);
          return (
            <div key={c.id} className="coll-card" onClick={() => navigate(`/collections/${c.id}`)}>
              <div className="ttl">{c.name.toLowerCase()}</div>
              <div className="num">{String(c.items).padStart(2,'0')} ITEMS</div>
              <div className="preview">
                {collItems.slice(0,4).map((it,i) => (
                  <div key={i} className="pv"><Art name={it.art} /></div>
                ))}
                {Array.from({length: Math.max(0, 4 - collItems.length)}).map((_,i) => (
                  <div key={'e'+i} className="pv" style={{ border: '1px dashed #11111133' }}></div>
                ))}
              </div>
              <div className="footer-row">
                <span className={c.public ? 'caption' : 'label'}>{c.public ? 'PUBLIC' : 'PRIVATE'}</span>
                <span className="label">{c.date}</span>
              </div>
            </div>
          );
        })}
        <div className="coll-card dashed">
          <div>
            <div className="display" style={{ marginBottom: 8 }}>+</div>
            <div className="label">NEW COLLECTION</div>
          </div>
        </div>
      </div>
    </>
  );
}
