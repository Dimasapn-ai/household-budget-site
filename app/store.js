// Tiny localStorage store. Keys are versioned; seed data loads on first run and every
// change is saved immediately, so the budget survives reloads with no server at all.
import { SEED_TX, SEED_BILLS, SEED_GOALS } from './data.js';
const KEY = 'hearth-ledger-v1';
function load() {
  try { const raw = localStorage.getItem(KEY); if (raw) { const p = JSON.parse(raw); if (Array.isArray(p.tx)) return p; } } catch {}
  return { tx: SEED_TX, bills: SEED_BILLS, goals: SEED_GOALS, month: '2026-11' };
}
export const state = load();
export function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} }
export function resetAll() { localStorage.removeItem(KEY); location.hash = '#/'; location.reload(); }
export const money = (v) => (v < 0 ? '-$' : '$') + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export function monthTx(month = state.month) { return state.tx.filter((t) => t.date.startsWith(month)); }
export function totals(month = state.month) {
  const rows = monthTx(month); let inc = 0, exp = 0;
  for (const t of rows) (t.type === 'income' ? (inc += t.amount) : (exp += t.amount));
  return { inc, exp, left: inc - exp, rows };
}
export function byCategory(month = state.month) {
  const map = new Map();
  for (const t of monthTx(month)) if (t.type === 'expense') map.set(t.category, (map.get(t.category) || 0) + t.amount);
  return [...map.entries()].sort((a, b) => b[1] - a[1]);
}
