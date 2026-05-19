// App — routing, state, Tweaks panel wiring
const { useState: uS, useEffect: uE } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "density": "sparse",
  "typography": "mono",
  "cardLayout": "metadata",
  "showEmpty": false
}/*EDITMODE-END*/;

function App() {
  const data = window.__DATA;
  const [route, setRoute] = uS({ name: 'grid' });
  const [uploadOpen, setUploadOpen] = uS(false);
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // open upload modal on global event
  uE(() => {
    const h = () => setUploadOpen(true);
    window.addEventListener('open-upload', h);
    return () => window.removeEventListener('open-upload', h);
  }, []);

  // density buttons (in metabar) post events
  uE(() => {
    const h = (e) => setTweak('density', e.detail);
    window.addEventListener('set-density', h);
    return () => window.removeEventListener('set-density', h);
  }, [setTweak]);

  // sync typography to body
  uE(() => {
    document.body.classList.remove('font-pixel', 'font-typewriter');
    if (t.typography === 'pixel') document.body.classList.add('font-pixel');
    if (t.typography === 'typewriter') document.body.classList.add('font-typewriter');
  }, [t.typography]);

  // route element
  let view;
  if (t.showEmpty) {
    view = <EmptyState onAdd={() => setUploadOpen(true)} exit={() => setTweak('showEmpty', false)} />;
  } else if (route.name === 'grid') {
    view = <GridView data={data} density={t.density} cardLayout={t.cardLayout} setRoute={setRoute} />;
  } else if (route.name === 'detail') {
    const item = data.items.find(i => i.id === route.id) || data.featured[0];
    view = <DetailView item={item} data={data} setRoute={setRoute} />;
  } else if (route.name === 'collections') {
    view = <CollectionsView data={data} setRoute={setRoute} />;
  } else if (route.name === 'collection') {
    const c = data.collections.find(c => c.id === route.id);
    view = <CollectionDetail coll={c} data={data} setRoute={setRoute} density={t.density} cardLayout={t.cardLayout} />;
  } else if (route.name === 'search') {
    view = <SearchView data={data} density={t.density} cardLayout={t.cardLayout} setRoute={setRoute} />;
  } else if (route.name === 'profile') {
    view = <ProfileView data={data} setRoute={setRoute} />;
  }

  return (
    <div className="app">
      <MarginDecor />
      <TopBar route={route} setRoute={setRoute} />
      <div className="rule"></div>

      <main className="page">
        {view}
      </main>

      <StatusBar
        left={route.name === 'collection' ? 'COLLECTION VIEW' : route.name === 'detail' ? 'ITEM DETAIL' : 'A PRIVATE COLLECTION'}
        total={data.items.length}
        page={route.name === 'grid' ? '01/04' : route.name === 'collections' ? 'CHANNELS' : route.name === 'search' ? 'QUERY' : route.name === 'profile' ? 'USER' : 'DETAIL'}
      />

      <UploadModal open={uploadOpen} onClose={() => setUploadOpen(false)} data={data} />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Grid Density">
          <TweakRadio
            label="Density"
            value={t.density}
            options={[{ value: 'sparse', label: 'Sparse' }, { value: 'dense', label: 'Dense' }, { value: 'list', label: 'List' }]}
            onChange={v => setTweak('density', v)}
          />
        </TweakSection>
        <TweakSection label="Typography">
          <TweakRadio
            label="Font"
            value={t.typography}
            options={[{ value: 'mono', label: 'IBM Plex' }, { value: 'typewriter', label: 'Courier' }, { value: 'pixel', label: 'Bitmap' }]}
            onChange={v => setTweak('typography', v)}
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
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
