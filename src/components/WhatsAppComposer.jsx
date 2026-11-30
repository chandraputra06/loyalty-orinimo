// Tombol kirim pesan ber-emoji ke WhatsApp.
// Link web WhatsApp (wa.me / api.whatsapp.com) bisa mengubah emoji menjadi "�",
// jadi tombol utama membuka aplikasi WhatsApp langsung (whatsapp://),
// dengan cadangan "Salin pesan" dan "WhatsApp Web".
import { waApp, waLink } from '../lib/format.js';
import { useUi } from '../context/Ui.jsx';

export default function WhatsAppComposer({ phone, message, label = 'Kirim via WhatsApp', className = 'btn pri', style }) {
  const { toast } = useUi();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      toast('Pesan disalin! Tempel di chat WhatsApp pelanggan.', false, 'success');
    } catch {
      toast('Gagal menyalin. Pakai tombol WhatsApp Web.', true);
    }
  };

  return (
    <div style={style}>
      <a className={className} style={{ width: '100%' }} href={waApp(phone, message)}>{label}</a>
      <p className="small muted" style={{ margin: '6px 0 0', textAlign: 'center' }}>
        Aplikasi tidak terbuka?{' '}
        <button type="button" className="linkb" onClick={copy}>Salin pesan</button>
        {' · '}
        <a href={waLink(phone, message)} target="_blank" rel="noopener noreferrer">WhatsApp Web</a>
      </p>
    </div>
  );
}