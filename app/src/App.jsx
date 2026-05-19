import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './app/store';
import Layout from './components/Layout';
import GridView from './features/items/GridView';
import DetailView from './features/items/DetailView';
import CollectionsView from './features/collections/CollectionsView';
import CollectionDetail from './features/collections/CollectionDetail';
import SearchView from './features/search/SearchView';
import ProfileView from './features/profile/ProfileView';

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<GridView />} />
            <Route path="items/:id" element={<DetailView />} />
            <Route path="collections" element={<CollectionsView />} />
            <Route path="collections/:id" element={<CollectionDetail />} />
            <Route path="search" element={<SearchView />} />
            <Route path="profile" element={<ProfileView />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}
