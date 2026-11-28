// The savings-goal planner: how long a target takes at a monthly saving,
// plus an emergency-fund calculator (3x / 6x monthly essentials).

import { rupiah, monthsLabel } from './format.js';
import { getTotals } from './calculator.js';

function readNumber(id, fallback) {
  const el = document.getElementById(id);
  if (!el) return fallback;
  const v = Number(el.value);
  return v > 0 ? v : fallback;
}

function renderGoal() {
  const target = readNumber('goalTarget', 0);
  const monthly = readNumber('goalMonthly', 0);
  const saved = readNumber('goalSaved', 0);
  const out = document.getElementById('goalResult');
  if (!out) return;
  const nameEl = document.getElementById('goalName');
  const name = (nameEl && nameEl.value.trim()) || 'Target tabungan';
  if (!target || !monthly) {
    out.innerHTML = '<p>Isi target dan tabungan bulanan untuk melihat hitungannya.</p>';
    return;
  }
  const remaining = Math.max(0, target - saved);
  const months = remaining / monthly;
  const finish = new Date();
  finish.setMonth(finish.getMonth() + Math.ceil(months));
  const done = remaining <= 0;
  const pct = Math.min(100, (saved / target) * 100);
  out.innerHTML =
    '<p class="goal-line"><strong>' + name + ':</strong> ' + rupiah(target) + '</p>' +
    '<div class="progress"><div class="progress-fill" style="width:' + pct.toFixed(1) + '%"></div></div>' +
    '<p>Terkumpul ' + rupiah(saved) + ' (' + pct.toLocaleString('id-ID', { maximumFractionDigits: 1 }) + '%). ' +
    (done ? 'Target tercapai — selamat!' :
      'Sisa ' + rupiah(remaining) + ' — selesai dalam <strong>' + monthsLabel(months) + '</strong>' +
      ' (sekitar ' + finish.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }) + ')' +
      ' dengan menabung ' + rupiah(monthly) + ' per bulan.') + '</p>';
}

function renderFund() {
  const essentials = readNumber('essentialsInput', 0);
  const out = document.getElementById('fundResult');
  if (!out) return;
  if (!essentials) {
    out.innerHTML = '<p>Isi belanja kebutuhan pokok bulananmu untuk menghitung dana darurat.</p>';
    return;
  }
  out.innerHTML =
    '<p><strong>Dana darurat 3 bulan:</strong> ' + rupiah(essentials * 3) + ' (minimal, untuk lajang).</p>' +
    '<p><strong>Dana darurat 6 bulan:</strong> ' + rupiah(essentials * 6) + ' (aman untuk keluarga dengan anak).</p>' +
    '<p>Simpan di tempat yang mudah dicairkan — tabungan atau deposito jangka pendek — bukan di saham.</p>';
}

export function initGoals() {
  const fill = document.getElementById('useSurplus');
  if (fill) {
    fill.addEventListener('click', () => {
      const t = getTotals();
      const monthly = document.getElementById('goalMonthly');
      if (monthly && t.remain > 0) {
        monthly.value = t.remain;
        renderGoal();
      }
    });
  }
  ['goalName', 'goalTarget', 'goalMonthly', 'goalSaved'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', renderGoal);
  });
  const ess = document.getElementById('essentialsInput');
  if (ess) ess.addEventListener('input', renderFund);
  const preset = document.getElementById('essentialsPreset');
  if (preset) {
    preset.addEventListener('click', () => {
      const t = getTotals();
      if (ess) ess.value = t.needs;
      renderFund();
    });
  }
  renderGoal();
  renderFund();
}
