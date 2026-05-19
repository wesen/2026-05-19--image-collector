import { useNavigate } from 'react-router-dom';
import { useGetUserQuery, useGetCollectionsQuery, useGetItemsQuery } from '../../api/apiSlice';
import Art from '../../art';

const ACTIVITY = [
  ['MAY 24', 'added plot_01.png', 'TO research'],
  ['MAY 23', 'added quote_safer.txt', 'TO reading'],
  ['MAY 22', 'tagged structure_02.png', 'WITH diagram, system'],
  ['MAY 21', 'created collection', 'PRINT'],
  ['MAY 20', 'made public', 'TYPE SPECIMENS'],
  ['MAY 18', 'imported 14 items', 'FROM pdp11_handbook.pdf'],
  ['MAY 17', 'added font_sample.png', 'TO type'],
];

export default function ProfileView() {
  const navigate = useNavigate();
  const { data: userData, isLoading } = useGetUserQuery();
  const { data: collData } = useGetCollectionsQuery();
  const { data: itemsData } = useGetItemsQuery();

  if (isLoading) return <div className="label" style={{ padding: '40px 0' }}>LOADING…</div>;

  const u = userData?.user;
  const collections = collData?.collections ?? [];
  const items = itemsData?.items ?? [];

  if (!u) return null;

  return (
    <>
      <div className="rule d"></div>

      <div className="profile-head">
        <div className="avatar"><Art name="dotcircle" /></div>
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
          <div className="s"><span className="k">PUBLIC</span><span className="v">{collections.filter(c => c.public).length}</span></div>
          <div className="s"><span className="k">FOLLOWING</span><span className="v">12</span></div>
        </dl>
      </div>

      <div className="rule"></div>
      <div className="metabar">
        <div className="label">PUBLIC COLLECTIONS</div>
        <div></div><div></div>
      </div>
      <div className="coll-grid">
        {collections.filter(c => c.public).map(c => {
          const collItems = items.filter(i => i.coll === c.id);
          return (
            <div key={c.id} className="coll-card" onClick={() => navigate(`/collections/${c.id}`)}>
              <div className="ttl">{c.name.toLowerCase()}</div>
              <div className="num">{String(c.items).padStart(2,'0')} ITEMS</div>
              <div className="preview">
                {collItems.slice(0,4).map((it,i) => (
                  <div key={i} className="pv"><Art name={it.art} /></div>
                ))}
              </div>
              <div className="footer-row">
                <span className="caption">PUBLIC</span>
                <span className="label">{c.date}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ height: 56 }}></div>
      <div className="rule"></div>
      <div className="metabar">
        <div className="label">RECENT ACTIVITY</div>
        <div></div><div></div>
      </div>
      <div className="activity">
        {ACTIVITY.map((r,i) => (
          <div key={i} className="row">
            <span className="when">{r[0]}</span>
            <span className="what">{r[1]}</span>
            <span className="where">{r[2]}</span>
          </div>
        ))}
      </div>
    </>
  );
}
