import { Outlet } from 'react-router-dom';
import TopBar from './TopBar';
import StatusBar from './StatusBar';
import MarginDecor from './MarginDecor';
import UploadModal from '../features/upload/UploadModal';

export default function Layout() {
  return (
    <div className="app">
      <MarginDecor />
      <TopBar />
      <div className="rule"></div>
      <main className="page">
        <Outlet />
      </main>
      <StatusBar />
      <UploadModal />
    </div>
  );
}
