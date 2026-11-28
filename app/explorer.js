// The category explorer: BPS figures by spending group, a regional
// comparison table, and the biggest single items BPS reports.

import { BPS_NATIONAL, BPS_REGIONS, BPS_TOP_ITEMS } from './data.js';
import { rupiah, percent } from './format.js';

const GROUPS = [
  {
    id: 'makanan', title: 'Makanan', share: 'Rp825.308 per orang/bulan',
    body: 'Setengah dari belanja rata-rata orang Indonesia adalah makanan (BPS, Maret 2026). Di kota besar porsinya lebih kecil (45% di Medan), di kabupaten bisa 57% (Lampung Selatan) — makin kecil porsi makanan, makin sejahtera, menurut BPS.',
    items: BPS_TOP_ITEMS.filter((x) => x.group === 'Makanan'),
  },
  {
    id: 'rumah', title: 'Perumahan & fasilitas rumah tangga', share: 'Rp298.956–Rp470.921 per orang/bulan',
    body: 'Item non-makanan terbesar di semua daerah yang BPS rilis: sewa atau cicilan, listrik, air, gas, dan perabot. Di Tanah Bumbu mencapai Rp470.921 per kapita per bulan.',
    items: BPS_TOP_ITEMS.filter((x) => x.group === 'Non-makanan' && x.item.indexOf('Perumahan') === 0),
  },
  {
    id: 'jasa', title: 'Barang & jasa lainnya', share: 'Rp130.858–Rp216.938 per orang/bulan',
    body: 'Perawatan diri, jasa tukang, biaya administrasi, dan kebutuhan rumah tangga lain. Pos ini membengkak diam-diam karena terdiri dari banyak belanja kecil.',
    items: BPS_TOP_ITEMS.filter((x) => x.group === 'Non-makanan' && x.item.indexOf('Barang & jasa') === 0),
  },
  {
    id: 'lain', title: 'Pakaian, kesehatan & pendidikan', share: 'Sisa belanja non-makanan',
    body: 'BPS mengelompokkan pakaian, kesehatan, pendidikan, dan barang tahan lama di luar tiga pos besar di atas. Barang tahan lama sekitar Rp102.481 per kapita per bulan (Tanah Bumbu).',
    items: BPS_TOP_ITEMS.filter((x) => x.group === 'Non-makanan' && x.item.indexOf('Barang tahan lama') === 0),
  },
];

export function initExplorer() {
  const cards = document.getElementById('categoryCards');
  if (cards) {
    cards.innerHTML = GROUPS.map((g) =>
      '<article class="cat-card"><h3>' + g.title + '</h3>' +
      '<p class="cat-share">' + g.share + '</p><p>' + g.body + '</p>' +
      '<ul>' + g.items.map((it) =>
        '<li><strong>' + it.item + '.</strong> ' + it.detail + '</li>').join('') + '</ul></article>'
    ).join('');
  }
  const table = document.getElementById('regionTable');
  if (table) {
    const rows = BPS_REGIONS.map((r) =>
      '<tr><td>' + r.name + '</td><td>' + rupiah(r.total) + '</td>' +
      '<td>' + r.foodShare.toLocaleString('id-ID') + '%</td><td>' + r.note + '</td></tr>').join('');
    table.innerHTML = '<thead><tr><th>Daerah</th><th>Per orang/bulan</th><th>Porsi makanan</th><th>Catatan BPS</th></tr></thead><tbody>' + rows + '</tbody>';
  }
  const national = document.getElementById('nationalSplit');
  if (national) {
    national.innerHTML =
      '<li><strong>Per orang per bulan:</strong> ' + rupiah(BPS_NATIONAL.perCapitaPerMonth) + ' (BPS, Maret 2026)</li>' +
      '<li><strong>Makanan:</strong> ' + rupiah(BPS_NATIONAL.foodPerCapita) + ' — kota ' + rupiah(BPS_NATIONAL.urbanFood) + ', desa ' + rupiah(BPS_NATIONAL.ruralFood) + '</li>' +
      '<li><strong>Non-makanan:</strong> ' + rupiah(BPS_NATIONAL.nonFoodPerCapita) + ' — kota ' + rupiah(BPS_NATIONAL.urbanNonFood) + ', desa ' + rupiah(BPS_NATIONAL.ruralNonFood) + '</li>' +
      '<li><strong>Artinya:</strong> kota membelanjakan lebih banyak untuk non-makanan (' + percent(BPS_NATIONAL.urbanNonFood, BPS_NATIONAL.urbanFood + BPS_NATIONAL.urbanNonFood) + '), desa sebaliknya.</li>';
  }
}
