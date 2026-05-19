// App v2 — programme-strict. Drops the typography tweak (one family only).
const { useState: uSA, useEffect: uEA } = React;

const TWEAK_DEFAULTS_V2 = /*EDITMODE-BEGIN*/{
  "density": "sparse",
  "cardLayout": "metadata",
  "showEmpty": false
}/*EDITMODE-END*/;

function AppV2() {
  const data = window.__DATA;
  const [route, setRoute] = uSA({ name: 'grid' });
  const [uploadOpen, setUploadOpen] = uSA(false);
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS_V2);

  uEA(() => {
    const h = () => setUploadOpen(true);
    window.addEventListener('open-upload', h);
    return () => window.removeEventListener('open-upload', h);
  }, []);

  uEA(() => {
    const h = (e) => setTweak('density', e.detail);
    window.addEventListener('set-density', h);
    return () => window.removeEventListener('set-density', h);
  }, [setTweak]);

  let view;
  if (t.showEmpty) {
    view = <EmptyStateV2 onAdd={() => setUploadOpen(true)} exit={() => setTweak('showEmpty', false)} />;
  } else if (route.name === 'grid') {
    view = <GridViewV2 data={data} density={t.density} cardLayout={t.cardLayout} setRoute={setRoute} />;
  } else if (route.name === 'detail') {
    const item = data.items.find(i => i.id === route.id) || data.featured[0];
    view = <DetailViewV2 item={item} data={data} setRoute={setRoute} />;
  } else if (route.name === 'collections') {
    view = <CollectionsViewV2 data={data} setRoute={setRoute} />;
  } else if (route.name === 'collection') {
    const c = data.collections.find(c => c.id === route.id);
    view = <CollectionDetailV2 coll={c} data={data} setRoute={setRoute} density={t.density} cardLayout={t.cardLayout} />;
  } else if (route.name === 'search') {
    view = <SearchViewV2 data={data} density={t.density} cardLayout={t.cardLayout} setRoute={setRoute} />;
  } else if (route.name === 'profile') {
    view = <ProfileViewV2 data={data} setRoute={setRoute} />;
  }

  const pageLabel =
    route.name === 'detail'     ? 'DETAIL' :
    route.name === 'collection' ? 'COLLECTION' :
    route.name === 'collections'? 'CHANNELS' :
    route.name === 'search'     ? 'QUERY' :
    route.name === 'profile'    ? 'USER' :
                                  '01';
  const leftLabel =
    route.name === 'detail'     ? 'ITEM DETAIL' :
    route.name === 'collection' ? 'COLLECTION VIEW' :
                                  'A PRIVATE ARCHIVE';

  return (
    <div className="app">
      <MarginDecorV2 />
      <TopBarV2 route={route} setRoute={setRoute} />
      <div className="rule"></div>

      <main className="page">
        {view}
      </main>

      <StatusBarV2 left={leftLabel} total={data.items.length} page={pageLabel} />

      <UploadModalV2 open={uploadOpen} onClose={() => setUploadOpen(false)} data={data} />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Grid Density">
          <TweakRadio
            label="Density"
            value={t.density}
            options={[{ value: 'sparse', label: 'Sparse' }, { value: 'dense', label: 'Dense' }, { value: 'list', label: 'List' }]}
            onChange={v => setTweak('density', v)}
          />
        </TweakSection>
        <TweakSection label="Item Card">
          <TweakRadio
            label="Layout"
            value={t.cardLayout}
            options={[{ value: 'metadata', label: 'Metadata' }, { value: 'minimal', label: 'Minimal' }, { value: 'overlay', label: 'Overlay' }]}
            onChange={v => setTweak('cardLayout', v)}
          />
        </TweakSection>
        <TweakSection label="State">
          <TweakToggle label="Empty / new-user state" value={t.showEmpty} onChange={v => setTweak('showEmpty', v)} />
        </TweakSection>
        <TweakSection label="Programme">
          <div className="body" style={{ color: 'var(--mute)', textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: 11, lineHeight: 1.5 }}>
            1 family · 1 weight · 2 sizes · 4 roles. typography variations have been removed; the programme is binding.
          </div>
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<AppV2 />);
