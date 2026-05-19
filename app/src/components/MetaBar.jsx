import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setDensity, setSort } from '../app/reducer';

const SORT_OPTIONS = ['date added', 'name (a→z)', 'type', 'size', 'random'];

export default function MetaBar({ count, countLabel = 'items' }) {
  const dispatch = useDispatch();
  const { density, sort } = useSelector(s => s.ui);
  const [sortOpen, setSortOpen] = useState(false);

  return (
    <div className="metabar">
      <div className="count">{String(count).padStart(3,'0')} {countLabel}</div>
      <div className="sort" onClick={() => setSortOpen(o => !o)}>
        <span className="label">SORTED BY {sort.toUpperCase()}</span>
        <span className="label">▼</span>
        {sortOpen && (
          <div className="dropdown" onClick={e => e.stopPropagation()}>
            {SORT_OPTIONS.map(o => (
              <button key={o} className={'label ' + (sort === o ? 'on' : '')} onClick={() => { dispatch(setSort(o)); setSortOpen(false); }}>
                {o.toUpperCase()}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="view-toggle">
        <span className="label" style={{ alignSelf: 'center', marginRight: 4 }}>VIEW</span>
        {['sparse', 'dense', 'list'].map(d => (
          <button key={d} className={'label ' + (density === d ? 'on' : '')} onClick={() => dispatch(setDensity(d))}>
            {d.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}
