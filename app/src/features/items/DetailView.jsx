import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetItemQuery } from '../../api/apiSlice';
import Art from '../../art';

export default function DetailView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading } = useGetItemQuery(id);
  const [zoom, setZoom] = useState(100);

  if (isLoading) return <div className="label" style={{ padding: '40px 0' }}>LOADING…</div>;
  if (!data?.item) return <div className="label">ITEM NOT FOUND</div>;

  const item = data.item;

  return (
    <>
      <button className="back label" onClick={() => navigate('/')}>← ALL ITEMS</button>
      <div className="rule"></div>
      <div className="detail">
        <div>
          <div className="viewer">
            <div style={{ transform: `scale(${zoom/100})`, transformOrigin: 'center', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Art name={item.art} scale={1.4} />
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
            {item.dim && <><dt>DIMENSIONS</dt><dd>{item.dim}</dd></>}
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
            <span className="hstack" style={{ cursor: 'pointer' }} onClick={() => navigate(`/collections/${item.coll}`)}>
              <span style={{ width: 10, height: 10, background: '#111', display: 'inline-block' }}></span>
              <span className="caption">{item.coll.toUpperCase()}</span>
            </span>
          </div>
        </aside>
      </div>
    </>
  );
}
