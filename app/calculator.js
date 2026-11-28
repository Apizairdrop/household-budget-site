// The budget calculator: income vs expenses, computed live from the
// inputs on the Kalkulator view and mirrored on the Beranda view.

import { EXAMPLE_EXPENSES, INCOME_PRESETS } from './data.js';
import { rupiah, percent } from './format.js';
import { drawDonut, drawBars, CHART_COLORS } from './charts.js';

let expenseValues = {};
let currentIncome = INCOME_PRESETS[0].income;
let householdSize = 4;

function loadSaved() {
  try {
    const raw = localStorage.getItem('rumahtangga-budget');
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved && typeof saved === 'object') {
      if (saved.expenses) expenseValues = saved.expenses;
      if (saved.income) currentIncome = saved.income;
      if (saved.size) householdSize = saved.size;
    }
  } catch (e) { /* private mode: keep defaults */ }
}

function save() {
  try {
    localStorage.setItem('rumahtangga-budget', JSON.stringify({
      expenses: expenseValues, income: currentIncome, size: householdSize,
    }));
  } catch (e) { /* private mode: nothing to save */ }
}

export function getTotals() {
  const expenseTotal = EXAMPLE_EXPENSES.reduce(
    (sum, item) => sum + (Number(expenseValues[item.id]) || 0), 0);
  const needs = EXAMPLE_EXPENSES.filter((x) => x.kind === 'need')
    .reduce((s, x) => s + (Number(expenseValues[x.id]) || 0), 0);
  const wants = EXAMPLE_EXPENSES.filter((x) => x.kind === 'want')
    .reduce((s, x) => s + (Number(expenseValues[x.id]) || 0), 0);
  return {
    income: currentIncome,
    expenseTotal,
    remain: currentIncome - expenseTotal,
    needs,
    wants,
    savings: Math.max(0, currentIncome - expenseTotal),
    size: householdSize,
  };
}

function adviceFor(t) {
  const tips = [];
  if (t.remain < 0) {
    tips.push('Anggaran ini defisit ' + rupiah(-t.remain) + '. Satu UMP Jakarta (Rp5.729.876) tidak menutup belanja contoh keluarga 4 orang menurut BPS — kurangi dulu pos makan di luar, atau tambah penghasilan.');
    tips.push('Pos makan di luar & jajan adalah item makanan terbesar menurut BPS. Masak bekal 3 kali seminggu bisa memangkas pos ini sampai sepertiga.');
  } else if (t.remain < t.income * 0.1) {
    tips.push('Sisa hanya ' + percent(t.remain, t.income) + ' dari penghasilan. Sisihkan tabungan di awal gajian, sebelum uangnya habis untuk pos lain.');
  } else {
    tips.push('Sisa ' + rupiah(t.remain) + ' (' + percent(t.remain, t.income) + ') — cukup untuk menabung dan dana darurat. Lihat Rencana untuk mengubahnya jadi target.');
  }
  if (t.needs > t.income * 0.6) {
    tips.push('Kebutuhan memakan ' + percent(t.needs, t.income) + ' dari penghasilan, di atas patokan 50%. Perumahan adalah pos terbesar — pertimbangkan hunian lebih dekat ke tempat kerja.');
  }
  if (t.wants > t.income * 0.35) {
    tips.push('Keinginan ' + percent(t.wants, t.income) + ' dari penghasilan, di atas patokan 30%. Potong satu langganan yang jarang dipakai bulan ini.');
  }
  return tips;
}

function render() {
  const t = getTotals();
  const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
  set('calcIncome', rupiah(t.income));
  set('calcExpense', rupiah(t.expenseTotal));
  set('calcRemain', rupiah(t.remain));
  set('homeIncome', rupiah(t.income));
  set('homeExpense', rupiah(t.expenseTotal));
  set('homeRemain', rupiah(t.remain));
  const remainEl = document.getElementById('calcRemain');
  if (remainEl) remainEl.className = t.remain < 0 ? 'money bad' : 'money good';
  const homeRemainEl = document.getElementById('homeRemain');
  if (homeRemainEl) homeRemainEl.className = t.remain < 0 ? 'money bad' : 'money good';
  set('calcVerdict', t.remain < 0
    ? 'Defisit — pengeluaran melebihi penghasilan. Turunkan satu pos di bawah.'
    : t.remain < t.income * 0.1
      ? 'Seimbang tapi tipis — sisakan tabungan di awal gajian.'
      : 'Surplus — ada ruang untuk menabung dan dana darurat.');
  set('bpsCompare', 'Belanja contoh ini ' + rupiah(t.expenseTotal) + ' untuk ' + t.size +
    ' orang — BPS mencatat rata-rata Rp1.650.000 per orang per bulan (Maret 2026).');

  const slices = EXAMPLE_EXPENSES.map((item) => ({
    label: item.label, value: Number(expenseValues[item.id]) || 0,
  }));
  const donut = document.getElementById('calcDonut');
  if (donut) drawDonut(donut, slices);
  const homeDonut = document.getElementById('homeDonut');
  if (homeDonut) drawDonut(homeDonut, slices);

  const bars = document.getElementById('ruleBars');
  if (bars) {
    drawBars(bars, [
      { label: 'Kebutuhan (kamu)', value: t.needs, max: t.income, color: CHART_COLORS[0], note: percent(t.needs, t.income) + ' · patokan 50%' },
      { label: 'Keinginan (kamu)', value: t.wants, max: t.income, color: CHART_COLORS[1], note: percent(t.wants, t.income) + ' · patokan 30%' },
      { label: 'Tabungan (sisa)', value: t.savings, max: t.income, color: CHART_COLORS[2], note: percent(t.savings, t.income) + ' · patokan 20%' },
    ]);
  }

  const legend = document.getElementById('donutLegend');
  if (legend) {
    legend.innerHTML = slices.map((s, i) => {
      const dot = '<span class="dot" style="background:' + CHART_COLORS[i % CHART_COLORS.length] + '"></span>';
      return '<li>' + dot + s.label + ' — <strong>' + rupiah(s.value) + '</strong> (' + percent(s.value, t.expenseTotal) + ')</li>';
    }).join('');
  }
  const advice = document.getElementById('adviceList');
  if (advice) {
    advice.innerHTML = adviceFor(t).map((tip) => '<li>' + tip + '</li>').join('');
  }
  const top = document.getElementById('topExpenses');
  if (top) {
    const ranked = slices.slice().sort((a, b) => b.value - a.value).slice(0, 3);
    top.innerHTML = ranked.map((s, i) =>
      '<li><span class="rank">' + (i + 1) + '</span> ' + s.label +
      ' — <strong>' + rupiah(s.value) + '</strong></li>').join('');
  }
  save();
}

export function initCalculator() {
  loadSaved();
  EXAMPLE_EXPENSES.forEach((item) => {
    if (expenseValues[item.id] === undefined) expenseValues[item.id] = item.amount;
  });
  const incomeInput = document.getElementById('incomeInput');
  if (incomeInput) {
    incomeInput.value = currentIncome;
    incomeInput.addEventListener('input', () => {
      currentIncome = Number(incomeInput.value) || 0;
      render();
    });
  }
  const preset = document.getElementById('presetSelect');
  if (preset) {
    preset.addEventListener('change', () => {
      const found = INCOME_PRESETS.find((p) => p.id === preset.value);
      if (found) {
        currentIncome = found.income;
        if (incomeInput) incomeInput.value = found.income;
        render();
      }
    });
  }
  const sizeInput = document.getElementById('familyInput');
  if (sizeInput) {
    sizeInput.value = householdSize;
    sizeInput.addEventListener('input', () => {
      householdSize = Math.max(1, Math.min(12, Number(sizeInput.value) || 1));
      render();
    });
  }
  const rows = document.getElementById('expenseRows');
  if (rows) {
    rows.innerHTML = EXAMPLE_EXPENSES.map((item) =>
      '<label class="expense-row"><span class="expense-label">' + item.label +
      '<small>' + item.tip + '</small></span>' +
      '<span class="expense-input"><span>Rp</span>' +
      '<input type="number" min="0" step="10000" data-expense="' + item.id +
      '" value="' + expenseValues[item.id] + '" aria-label="' + item.label + '"></span></label>'
    ).join('');
    rows.querySelectorAll('input[data-expense]').forEach((input) => {
      input.addEventListener('input', () => {
        expenseValues[input.dataset.expense] = Number(input.value) || 0;
        render();
      });
    });
  }
  const reset = document.getElementById('resetBudget');
  if (reset) {
    reset.addEventListener('click', () => {
      EXAMPLE_EXPENSES.forEach((item) => { expenseValues[item.id] = item.amount; });
      currentIncome = INCOME_PRESETS[0].income;
      householdSize = EXAMPLE_HOUSEHOLD_SIZE;
      if (incomeInput) incomeInput.value = currentIncome;
      if (sizeInput) sizeInput.value = householdSize;
      if (preset) preset.value = INCOME_PRESETS[0].id;
      rows.querySelectorAll('input[data-expense]').forEach((input) => {
        input.value = expenseValues[input.dataset.expense];
      });
      render();
    });
  }
  render();
}
