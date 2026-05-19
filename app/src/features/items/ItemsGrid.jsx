import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Art from '../../art';

function ItemCard({ item, onClick }) {
  return (
    <div className="item" onClick={onClick}>
      <div className="frame">
        <Art name={item.art} />
      </div>
      <div className="meta">
        <div className="name">{item.name}</div>
        <div className="sub">
          <span>{item.type.toUpperCase()}{item.dim ? ' · ' + item.dim : ''}</span>
          <span className="date">{item.date}</span>
        </div>
      </div>
    </div>
  );
}

export default function ItemsGrid({ items }) {
  const navigate = useNavigate();
  const { density, cardLayout } = useSelector(s => s.ui);

  const pick = (it) => navigate(`/items/${it.id}`);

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
          <div key={it.id} className="item" onClick={() => pick(it)}>
            <div className="frame"><Art name={it.art} /></div>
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
        <ItemCard key={it.id} item={it} onClick={() => pick(it)} />
      ))}
    </div>
  );
}
