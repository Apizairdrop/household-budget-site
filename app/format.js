// Small formatting helpers shared by every view.

export function rupiah(n) {
  const v = Math.round(Number(n) || 0);
  const sign = v < 0 ? '-' : '';
  const digits = String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return sign + 'Rp' + digits;
}

export function rupiahShort(n) {
  const v = Number(n) || 0;
  if (Math.abs(v) >= 1000000) return 'Rp' + (v / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 2 }) + ' jt';
  if (Math.abs(v) >= 1000) return 'Rp' + Math.round(v / 1000) + ' rb';
  return rupiah(v);
}

export function percent(part, whole) {
  if (!whole) return '0%';
  return ((part / whole) * 100).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + '%';
}

export function monthsLabel(n) {
  if (!isFinite(n) || n <= 0) return '—';
  const m = Math.ceil(n);
  if (m < 12) return m + ' bulan';
  const y = Math.floor(m / 12);
  const rest = m % 12;
  return y + ' tahun' + (rest ? ' ' + rest + ' bulan' : '');
}
