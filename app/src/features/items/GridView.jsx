import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useGetItemsQuery } from '../../api/apiSlice';
import MetaBar from '../../components/MetaBar';
import ItemsGrid from './ItemsGrid';

export default function GridView() {
  const { data, isLoading } = useGetItemsQuery();
  const sort = useSelector(s => s.ui.sort);

  const sorted = useMemo(() => {
    if (!data?.items) return [];
    const list = [...data.items];
    if (sort === 'name (a→z)') list.sort((a,b) => a.name.localeCompare(b.name));
    else if (sort === 'type') list.sort((a,b) => a.type.localeCompare(b.type));
    else if (sort === 'size') list.sort((a,b) => (a.size||'').localeCompare(b.size||''));
    else if (sort === 'random') list.sort(() => Math.random() - 0.5);
    return list;
  }, [sort, data]);

  if (isLoading) return <div className="label" style={{ padding: '40px 0' }}>LOADING…</div>;

  return (
    <>
      <MetaBar count={data?.items?.length ?? 0} />
      <ItemsGrid items={sorted} />
    </>
  );
}
