import { useLocation } from 'react-router-dom';
import { useGetItemsQuery } from '../api/apiSlice';

export default function StatusBar() {
  const { data: itemsData } = useGetItemsQuery();
  const total = itemsData?.items?.length ?? 0;
  const location = useLocation();

  const leftLabel =
    location.pathname.startsWith('/items/') ? 'ITEM DETAIL' :
    location.pathname.startsWith('/collections/') ? 'COLLECTION VIEW' :
    'A PRIVATE ARCHIVE';

  const pageLabel =
    location.pathname.startsWith('/items/') ? 'DETAIL' :
    location.pathname.startsWith('/collections/') ? 'COLLECTION' :
    location.pathname === '/collections' ? 'CHANNELS' :
    location.pathname === '/search' ? 'QUERY' :
    location.pathname === '/profile' ? 'USER' :
    '01';

  return (
    <footer className="statusbar">
      <div className="left">
        <span className="dot"></span>
        <span className="badge label">{leftLabel}</span>
      </div>
      <div className="center label">
        <span>/  /  /  /  /  /  /</span>
        <span className="dot"></span>
        <span className="dot" style={{ background: '#8a8a85' }}></span>
        <span className="dot"></span>
        <span>+</span>
        <span>·  ·  ·  ·  ·  ·  ·</span>
      </div>
      <div className="right label">TOTAL {String(total).padStart(3,'0')} ITEMS · PAGE {pageLabel}</div>
    </footer>
  );
}
