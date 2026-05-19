import { useParams, useNavigate } from 'react-router-dom';
import { useGetCollectionQuery } from '../../api/apiSlice';
import { useSelector } from 'react-redux';
import ItemsGrid from '../items/ItemsGrid';

export default function CollectionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading } = useGetCollectionQuery(id);
  const { density, cardLayout } = useSelector(s => s.ui);

  if (isLoading) return <div className="label" style={{ padding: '40px 0' }}>LOADING…</div>;
  if (!data?.collection) return <div className="label">COLLECTION NOT FOUND</div>;

  const { collection: coll, items } = data;

  return (
    <>
      <button className="back label" onClick={() => navigate('/collections')}>← COLLECTIONS</button>
      <div className="rule"></div>

      <div className="coll-head">
        <div>
          <div className="label" style={{ marginBottom: 8 }}>COLLECTION · {coll.public ? 'PUBLIC' : 'PRIVATE'}</div>
          <h1 className="display">{coll.name.toLowerCase()}</h1>
          <p>{coll.desc}</p>
        </div>
        <dl className="kv">
          <dt>ITEMS</dt><dd>{coll.items}</dd>
          <dt>STARTED</dt><dd>JAN 12, 2025</dd>
          <dt>UPDATED</dt><dd>{coll.date.toLowerCase()}</dd>
          <dt>URL</dt><dd>link-collector://c/{coll.id}</dd>
        </dl>
      </div>
      <div className="rule d"></div>

      <div className="metabar">
        <div className="count">{String(items.length).padStart(3,'0')} items</div>
        <div className="sort"><span className="label">SORTED BY DATE ADDED</span></div>
        <div className="view-toggle">
          <button className="btn">+ ADD ITEM</button>
          <button className="btn">SHARE</button>
        </div>
      </div>

      <ItemsGrid items={items} />
    </>
  );
}
