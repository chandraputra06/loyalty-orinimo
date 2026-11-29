import { useState } from 'react';
import { Modal } from './Bits.jsx';
import { waLink } from '../lib/format.js';

export default function WhatsAppComposer({ phone, message, label, className = 'btn pri', style }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(message);

  const edit = () => {
    setDraft(message);
    setOpen(true);
  };

  return (
    <>
      <button type="button" className={className} style={style} onClick={edit}>{label}</button>
      <Modal open={open} onClose={() => setOpen(false)} width="min(560px, 100%)">
        <h2>Edit pesan WhatsApp</h2>
        <p className="small muted">Ubah teks dan tambahkan emoji sesuai keinginan sebelum membuka WhatsApp.</p>
        <textarea className="wa-draft" aria-label="Pesan WhatsApp" value={draft} onChange={(e) => setDraft(e.target.value)} />
        <div className="row" style={{ justifyContent: 'center', marginTop: 14 }}>
          <button type="button" className="btn ghost" onClick={() => setOpen(false)}>Batal</button>
          <a className="btn pri" href={waLink(phone, draft)} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Buka WhatsApp</a>
        </div>
      </Modal>
    </>
  );
}
