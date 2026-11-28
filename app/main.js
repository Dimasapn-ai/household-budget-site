// Hearth & Ledger router + interactions. Hash routes:
//   #/ dashboard · #/transactions · #/budgets · #/bills · #/goals · #/insights
// window.__shotReady flips true once a page is fully rendered (screenshot helper).
import { state, save, resetAll } from './store.js';
import { dashboard, transactions, budgets, bills, goals, insights, missing } from './views.js';
const app = document.getElementById('app');
const PAGES = { '': dashboard, transactions, budgets, bills, goals, insights };
function render() {
  window.__shotReady = false;
  const route = location.hash.replace(/^#\//, '').split('?')[0];
  const page = PAGES[route] || missing;
  document.title = (route ? route[0].toUpperCase() + route.slice(1) + ' · ' : '') + 'Hearth & Ledger — Household Budget';
  app.innerHTML = page();
  wire(); window.scrollTo(0, 0); window.__shotReady = true;
}
function wire() {
  const monthSel = document.getElementById('monthSel');
  if (monthSel) monthSel.addEventListener('change', () => { state.month = monthSel.value; save(); render(); });
  const form = document.getElementById('txForm');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault(); const f = new FormData(form);
    const amount = Number(f.get('amount')); if (!(amount > 0)) return;
    state.tx.push({ id: 'tx-' + Date.now(), date: String(f.get('date')), category: String(f.get('category')), note: String(f.get('note')).trim() || 'Transaction', amount, type: String(f.get('type')) });
    state.month = String(f.get('date')).slice(0, 7); save(); render();
  });
  app.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => { state.tx = state.tx.filter((t) => t.id !== b.dataset.del); save(); render(); }));
  const search = document.getElementById('txSearch');
  if (search) search.addEventListener('input', () => {
    const q = search.value.toLowerCase(); let shown = 0;
    app.querySelectorAll('#txBody tr[data-note]').forEach((tr) => { const hit = tr.dataset.note.includes(q); tr.style.display = hit ? '' : 'none'; if (hit) shown++; });
    const c = document.getElementById('txCount'); if (c) c.textContent = shown + ' shown';
  });
  const csv = document.getElementById('csvBtn');
  if (csv) csv.addEventListener('click', () => {
    const rows = [['date','type','category','description','amount'], ...state.tx.map((t) => [t.date, t.type, t.category, '"' + t.note.replace(/"/g, '""') + '"', t.amount.toFixed(2)])];
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv' })); a.download = 'hearth-ledger-transactions.csv'; a.click(); URL.revokeObjectURL(a.href);
  });
  app.querySelectorAll('.goal-form').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault(); const g = state.goals.find((x) => x.id === f.dataset.goal); const v = Number(f.querySelector('input').value);
    if (g && v > 0) { g.saved = Math.min(g.target, g.saved + v); save(); render(); }
  }));
  const reset = document.getElementById('resetBtn'); if (reset) reset.addEventListener('click', resetAll);
}
window.addEventListener('hashchange', render);
render();
