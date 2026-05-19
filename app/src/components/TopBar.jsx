import { NavLink } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { openUploadModal } from '../app/reducer';

const tabs = [
  { to: '/',         label: 'LIBRARY' },
  { to: '/collections', label: 'COLLECTIONS' },
  { to: '/search',   label: 'SEARCH' },
  { to: '/profile',  label: 'PROFILE' },
];

export default function TopBar() {
  const dispatch = useDispatch();

  return (
    <header className="topbar">
      <div className="brand caption">
        <span className="sq"></span>
        <span>LINK-COLLECTOR</span>
      </div>
      <nav className="nav">
        {tabs.map(t => (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.to === '/'}
            className={({ isActive }) => isActive ? 'caption active' : 'label'}
          >
            {t.label}
          </NavLink>
        ))}
      </nav>
      <div className="right">
        <span className="label">1010   0101   1010</span>
        <span className="dots"><i></i><i></i><i></i><i></i></span>
        <button className="btn icon-btn" title="Add" onClick={() => dispatch(openUploadModal())}>
          + ADD
        </button>
      </div>
    </header>
  );
}
