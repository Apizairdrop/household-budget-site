// Wiring: hash router for the five views, the UMP 2026 table on the
// Panduan view, and startup for the calculator, explorer and planner.

import { initCalculator } from './calculator.js';
import { initExplorer } from './explorer.js';
import { initGoals } from './goals.js';
import { UMP_2026, UMK_JABODETABEK } from './data.js';
import { rupiah } from './format.js';

const VIEWS = ['home', 'kalkulator', 'kategori', 'rencana', 'panduan'];

function showView(name) {
  const view = VIEWS.includes(name) ? name : 'home';
  VIEWS.forEach((v) => {
    const section = document.getElementById('view-' + v);
    if (section) section.hidden = v !== view;
  });
  document.querySelectorAll('nav a').forEach((a) => {
    a.setAttribute('aria-current', a.dataset.view === view ? 'page' : 'false');
  });
  document.title = view === 'home'
    ? 'RumahTangga — Anggaran Rumah Tangga Indonesia'
    : 'RumahTangga — ' + view.charAt(0).toUpperCase() + view.slice(1);
  window.scrollTo(0, 0);
}

function route() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  showView(hash || 'home');
}

function buildUmpTable() {
  const table = document.getElementById('umpTable');
  if (!table) return;
  const rows = UMP_2026.map((r) =>
    '<tr><td>' + r.province + '</td><td>' + rupiah(r.value) + '</td>' +
    '<td>+' + r.rise.toLocaleString('id-ID') + '%</td><td>' + (r.note || '—') + '</td></tr>').join('');
  const umk = UMK_JABODETABEK.map((r) =>
    '<tr><td>' + r.area + ' (UMK)</td><td>' + rupiah(r.value) + '</td><td>—</td><td>Jabodetabek</td></tr>').join('');
  table.innerHTML = '<thead><tr><th>Wilayah</th><th>UMP/UMK 2026</th><th>Naik</th><th>Catatan</th></tr></thead><tbody>' + rows + umk + '</tbody>';
}

window.addEventListener('hashchange', route);
buildUmpTable();
initCalculator();
initExplorer();
initGoals();
route();
