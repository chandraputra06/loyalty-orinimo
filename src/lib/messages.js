// Teks pesan WhatsApp & ringkasan yang dipakai di banyak halaman.
import { cardLink, ORINIMO_WA } from '../config.js';
import { idr, waLink, fmtPhone } from './format.js';

export const cardMsg = (cu, token, s) =>
  `Thank you, Kak${cu.nickname ? ' ' + cu.nickname : ''}! 🍿☺️ Sampai jumpa di order berikutnya.\n\n` +
  `Ini kartu loyalty Orinimo Kakak:\n${cardLink(token)}\n\n` +
  `Setiap transaksi sebesar ${idr(s.unit)} mendapatkan 1 stamp. Untuk mendapat update promo, bisa info ke mimin ya😊\n`

export const activationLink = (actCode) => waLink(ORINIMO_WA, `Halo Orinimo, saya mau aktifkan kartu member. Kode: ${actCode}`);
export const recoveryLink = (ph) => waLink(ORINIMO_WA, `Halo Orinimo, link kartu member saya hilang. Nomor saya ${fmtPhone(ph)}. Mohon dikirim ulang ya.`);

export const oname = (o) => (o.items?.length ? o.items.map((i) => i.name + (i.qty > 1 ? ' ×' + i.qty : '')).join(', ') : 'Order lainnya');

export const progressText = (n, av, pct) => ({
  p: `${n}/10 stamps — ${10 - n} lagi untuk diskon ${pct}%`,
  r: av ? `Reward unlocked! ${av} voucher diskon tersedia.` : n === 0 ? 'Mulai kumpulkan stamp dari pembelianmu.' : '',
});

export const LAST_TOKEN = 'ori-last-token';
export const saveLastToken = (t) => { try { localStorage.setItem(LAST_TOKEN, t); } catch { /* */ } };
export const getLastToken = () => { try { return localStorage.getItem(LAST_TOKEN); } catch { return null; } };
export const clearLastToken = () => { try { localStorage.removeItem(LAST_TOKEN); } catch { /* */ } };

// Pesan saat kartu penuh 10 stamp dan voucher baru terbit.
export const rewardMsg = (cu, token, codes, pct, s) => {
  const many = codes.length > 1;
  return (
    `Selamat, Kak${cu.nickname ? ' ' + cu.nickname : ''}! 🎉 Kartu loyalty Orinimo Kakak sudah penuh 10 stamp.\n\n` +
    `Kakak dapat ${many ? codes.length + ' voucher' : 'voucher'} diskon ${pct}% untuk order berikutnya 🍿\n` +
    `Kode voucher: ${codes.join(', ')}\n` +
    (s.minOrder ? `Berlaku untuk belanja minimal ${idr(s.minOrder)}${s.cap ? `, potongan maksimal ${idr(s.cap)}` : ''}.\n` : s.cap ? `Potongan maksimal ${idr(s.cap)}.\n` : '') +
    `Cukup sebutkan kode ini ke admin saat order ya.\n\n` +
    `Cek kartu & voucher Kakak di sini:\n${cardLink(token)}`
  );
};