// Canvas charts, drawn by hand with no library: a donut for the expense
// split and horizontal bars for the 50/30/20 comparison.

const PALETTE = ['#0e7a5f', '#e8a13a', '#2f6fb2', '#c65d3a', '#7a5fb2', '#3a9a8a', '#b23a6e', '#6b8e23', '#4a4a4a'];

export function drawDonut(canvas, slices) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2;
  const outer = Math.min(w, h) / 2 - 6;
  const inner = outer * 0.62;
  ctx.clearRect(0, 0, w, h);
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  let angle = -Math.PI / 2;
  slices.forEach((slice, i) => {
    const sweep = (slice.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fill();
    angle += sweep;
  });
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#1c2b26';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Total', cx, cy - 11);
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillText(shortRupiah(total), cx, cy + 9);
}

function shortRupiah(n) {
  if (n >= 1000000) return 'Rp' + (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  return 'Rp' + Math.round(n / 1000) + ' rb';
}

export function drawBars(canvas, rows) {
  // rows: [{label, value, max, color, note}]
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  const rowH = h / rows.length;
  const labelW = 150;
  const barX = labelW;
  const barW = w - barX - 74;
  rows.forEach((row, i) => {
    const y = i * rowH + rowH / 2;
    ctx.fillStyle = '#1c2b26';
    ctx.font = '13px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(row.label, 4, y);
    const frac = Math.max(0, Math.min(1, row.value / (row.max || 1)));
    ctx.fillStyle = '#e3e8e4';
    ctx.fillRect(barX, y - 9, barW, 18);
    ctx.fillStyle = row.color;
    ctx.fillRect(barX, y - 9, Math.max(2, barW * frac), 18);
    ctx.fillStyle = '#1c2b26';
    ctx.fillText(row.note, barX + barW + 8, y);
  });
}

export const CHART_COLORS = PALETTE;
