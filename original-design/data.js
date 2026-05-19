// Mock data — items + collections
window.__DATA = (function () {
  const items = [
    { id: 'plot_01',       name: 'plot_01.png',         type: 'image', dim: '512×342', size: '28 KB',  date: 'MAY 24', dateFull: 'MAY 24, 2026  14:32', art: 'mountains',  tags: ['data','plot','graph','wireframe'], note: 'Early batch plot from archive.\nMultiple data series overlay.', coll: 'research' },
    { id: 'quote_safer',   name: 'quote_safer.txt',     type: 'text',  dim: null,      size: '1.1 KB', date: 'MAY 23', dateFull: 'MAY 23, 2026  09:14', art: 'quote',      tags: ['text','quote','design'],         note: 'From D. Saffer, found in old notes.', coll: 'reading' },
    { id: 'structure_02',  name: 'structure_02.png',    type: 'image', dim: '640×480', size: '14 KB',  date: 'MAY 22', dateFull: 'MAY 22, 2026  18:02', art: 'diagram',    tags: ['system','diagram','structure'],  note: 'Two-node graph, reference for a working sketch.', coll: 'research' },
    { id: 'circle_study',  name: 'circle_study.png',    type: 'image', dim: '512×512', size: '36 KB',  date: 'MAY 21', dateFull: 'MAY 21, 2026  22:48', art: 'dotcircle',  tags: ['halftone','sphere','print'],     note: 'Dot-screen study. Considering for cover.', coll: 'print' },
    { id: 'note_01',       name: 'note_01.txt',         type: 'text',  dim: null,      size: '920 B',  date: 'MAY 20', dateFull: 'MAY 20, 2026  11:01', art: 'aphorism',   tags: ['note','aphorism'],               note: '— A reminder for myself.', coll: 'reading' },
    { id: 'pdp11_handbook',name: 'pdp11_handbook.pdf',  type: 'file',  dim: null,      size: '1.3 MB', date: 'MAY 18', dateFull: 'MAY 18, 2026  16:32', art: 'book',       tags: ['hardware','manual','1972'],       note: 'Digital Equipment Corporation.', coll: 'research' },
    { id: 'font_sample',   name: 'font_sample.png',     type: 'image', dim: '600×300', size: '22 KB',  date: 'MAY 17', dateFull: 'MAY 17, 2026  08:21', art: 'alphabet',   tags: ['type','bitmap','specimen'],       note: 'Pixel specimen, full alphanumeric.', coll: 'type' },
    { id: 'model_01',      name: 'model_01.png',        type: 'image', dim: '640×400', size: '18 KB',  date: 'MAY 16', dateFull: 'MAY 16, 2026  19:55', art: 'flow',       tags: ['system','flow','diagram'],        note: 'Input → process → output. Classic.', coll: 'research' },
    { id: 'graphic_03',    name: 'graphic_03.png',      type: 'image', dim: '512×512', size: '8 KB',   date: 'MAY 15', dateFull: 'MAY 15, 2026  12:10', art: 'frames',     tags: ['minimal','geometry'],             note: 'Nested frame study.', coll: 'print' },
    { id: 'idea_02',       name: 'idea_02.txt',         type: 'text',  dim: null,      size: '1.2 KB', date: 'MAY 14', dateFull: 'MAY 14, 2026  21:33', art: 'quote2',     tags: ['note','interface','idea'],        note: '', coll: 'reading' },
    { id: 'network_01',    name: 'network_01.png',      type: 'image', dim: '640×480', size: '11 KB',  date: 'MAY 13', dateFull: 'MAY 13, 2026  10:08', art: 'network',    tags: ['network','graph','data'],         note: 'Sparse node graph, force-directed.', coll: 'research' },
    { id: 'terminal_01',   name: 'terminal_01.png',     type: 'image', dim: '512×342', size: '6 KB',   date: 'MAY 12', dateFull: 'MAY 12, 2026  03:14', art: 'terminal',   tags: ['terminal','dos','ui'],            note: 'DIR listing, MS-DOS-era.', coll: 'ui' },
    { id: 'crt_01',        name: 'crt_01.png',          type: 'image', dim: '480×320', size: '19 KB',  date: 'MAY 11', dateFull: 'MAY 11, 2026  17:42', art: 'crt',        tags: ['crt','screen','glitch'],          note: '', coll: 'ui' },
    { id: 'manuscript',    name: 'manuscript.txt',      type: 'text',  dim: null,      size: '4.4 KB', date: 'MAY 10', dateFull: 'MAY 10, 2026  20:01', art: 'manuscript', tags: ['writing','draft'],                note: 'Draft 02 — second pass.', coll: 'reading' },
    { id: 'ascii_face',    name: 'ascii_face.txt',      type: 'text',  dim: null,      size: '320 B',  date: 'MAY 09', dateFull: 'MAY 09, 2026  13:50', art: 'face',       tags: ['ascii','character'],              note: '', coll: 'print' },
    { id: 'circuit_01',    name: 'circuit_01.png',      type: 'image', dim: '720×540', size: '42 KB',  date: 'MAY 08', dateFull: 'MAY 08, 2026  07:11', art: 'circuit',    tags: ['hardware','schematic'],           note: 'Reference for a sketch.', coll: 'research' },
  ];

  const collections = [
    { id: 'research', name: 'Research',       items: 38,  public: false,  date: 'MAY 22, 2026', desc: 'Working notes, source diagrams, hardware references.' },
    { id: 'reading',  name: 'Reading',        items: 27,  public: false, date: 'MAY 20, 2026', desc: 'Excerpts, aphorisms, fragments worth keeping.' },
    { id: 'print',    name: 'Print',          items: 19,  public: true,  date: 'MAY 21, 2026', desc: 'Halftone, mark-making, things printed on paper.' },
    { id: 'type',     name: 'Type Specimens', items: 14,  public: true,  date: 'MAY 17, 2026', desc: 'Bitmap, pixel, vintage type.' },
    { id: 'ui',       name: 'UI / Ancient',   items: 22,  public: true,  date: 'MAY 12, 2026', desc: 'Terminal, DOS, early interfaces.' },
    { id: 'sketches', name: 'Sketches',       items: 11,  public: false, date: 'MAY 04, 2026', desc: 'Loose, unsorted, mine.' },
    { id: 'misc',     name: 'Misc',           items: 9,   public: false, date: 'APR 28, 2026', desc: 'Unfiled.' },
    { id: 'gifts',    name: 'For G.',         items: 4,   public: true,  date: 'APR 19, 2026', desc: 'Gifts in waiting.' },
  ];

  // Generate a longer list (142 items total) by duplicating with date variations
  const dateNames = ['MAY 24','MAY 23','MAY 22','MAY 21','MAY 20','MAY 18','MAY 17','MAY 16','MAY 15','MAY 14','MAY 13','MAY 12','MAY 11','MAY 10','MAY 09','MAY 08','MAY 07','MAY 06','MAY 05','MAY 04','MAY 03','MAY 02','MAY 01','APR 30','APR 28','APR 27','APR 25','APR 22','APR 19','APR 14','APR 11','APR 07'];
  const arts = ['mountains','quote','diagram','dotcircle','aphorism','book','alphabet','flow','frames','quote2','network','terminal','crt','manuscript','face','circuit'];
  const types = ['image','image','image','image','text','file'];
  const extras = [];
  let n = 100;
  for (let i = 0; i < n; i++) {
    const art = arts[i % arts.length];
    const t = types[i % types.length];
    extras.push({
      id: `gen_${i}`,
      name: `${art}_${String(i+20).padStart(2,'0')}.${t==='image'?'png':t==='text'?'txt':'pdf'}`,
      type: t,
      dim: t === 'image' ? ['512×342','640×480','512×512','480×320','720×540'][i%5] : null,
      size: t === 'image' ? `${10+i%40} KB` : t === 'text' ? `${300+i*7} B` : `${500+i*23} KB`,
      date: dateNames[(i+3) % dateNames.length],
      dateFull: `${dateNames[(i+3) % dateNames.length]}, 2026  ${String(i%24).padStart(2,'0')}:${String(i*7%60).padStart(2,'0')}`,
      art,
      tags: ['archive','batch'],
      note: '',
      coll: collections[(i+1) % collections.length].id,
    });
  }

  const allItems = items.concat(extras);
  // map collection counts roughly
  return {
    user: {
      name: 'A. Private',
      handle: '@private_collector',
      bio: 'Reader. Maker of small things. Saving images and a few words so they don\'t disappear. Print, type, machines.',
      itemCount: allItems.length,
      collCount: collections.length,
      joined: 'JAN 2025',
    },
    items: allItems,
    featured: items,    // 16 to display in main grid
    collections,
  };
})();
