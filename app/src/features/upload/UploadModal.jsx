import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { closeUploadModal } from '../../app/reducer';
import { useCreateItemMutation } from '../../api/apiSlice';
import { useGetCollectionsQuery } from '../../api/apiSlice';

export default function UploadModal() {
  const dispatch = useDispatch();
  const open = useSelector(s => s.ui.uploadModalOpen);
  const { data: collData } = useGetCollectionsQuery();
  const [createItem] = useCreateItemMutation();

  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [coll, setColl] = useState('research');
  const [tags, setTags] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!open) { setStep(1); setName(''); setTags(''); setNotes(''); }
  }, [open]);

  if (!open) return null;

  const collections = collData?.collections ?? [];

  const handleSave = async () => {
    await createItem({
      name: name || 'untitled_001.png',
      type: 'image',
      art: 'frames',
      coll,
      tags: tags ? tags.split(',').map(t => t.trim()) : [],
      note: notes,
      dim: null,
      size: '0 KB',
    });
    dispatch(closeUploadModal());
  };

  return (
    <div className="modal-scrim" onClick={() => dispatch(closeUploadModal())}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-x label" onClick={() => dispatch(closeUploadModal())}>×</button>
        <div className="label">STEP {step} OF 2</div>
        <h3 className="display">{step === 1 ? 'add item' : 'describe item'}</h3>
        <div className="sub">{step === 1 ? 'image, text, file, or paste a url.' : 'a few details before it goes in.'}</div>

        {step === 1 && (
          <>
            <div className="dropzone" onClick={() => setStep(2)}>
              <div className="display">+</div>
              <div className="label">DROP A FILE HERE</div>
              <div className="label" style={{ color: '#8a8a85' }}>OR CLICK TO BROWSE</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0 6px' }}>
              <span style={{ flex: 1, height: 1, background: '#11111133' }}></span>
              <span className="label">OR PASTE URL</span>
              <span style={{ flex: 1, height: 1, background: '#11111133' }}></span>
            </div>
            <input className="input" placeholder="https://…" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 24 }}>
              <span className="label">SUPPORTED · PNG · JPG · GIF · TXT · MD · PDF · URL</span>
              <button className="btn" onClick={() => setStep(2)}>NEXT ▸</button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="fieldrow"><label>NAME</label><input className="input" value={name || 'untitled_001.png'} onChange={e => setName(e.target.value)} /></div>
            <div className="fieldrow"><label>COLLECTION</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {collections.map(c => (
                  <button key={c.id} className={'tag ' + (coll===c.id?'on':'')} onClick={() => setColl(c.id)}>{c.name.toUpperCase()}</button>
                ))}
              </div>
            </div>
            <div className="fieldrow"><label>TAGS · COMMA SEPARATED</label><input className="input" value={tags} onChange={e => setTags(e.target.value)} placeholder="data, plot, wireframe" /></div>
            <div className="fieldrow"><label>NOTES · OPTIONAL</label>
              <textarea className="input" rows="3" placeholder="a line or two." style={{ resize: 'vertical' }} value={notes} onChange={e => setNotes(e.target.value)}></textarea>
            </div>
            <div className="fieldrow" style={{ marginTop: 16 }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                <input type="checkbox" /> MAKE PUBLIC WHEN COLLECTION IS PUBLIC
              </label>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24, gap: 12 }}>
              <button className="btn ghost" onClick={() => setStep(1)}>◂ BACK</button>
              <button className="btn" onClick={handleSave}>SAVE TO ARCHIVE</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
