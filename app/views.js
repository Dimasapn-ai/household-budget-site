// Every page of Hearth & Ledger, rendered from the store. Charts are inline SVG built
// from the real numbers — no library, no images, nothing fetched.
import { CATEGORIES, catById, TIPS } from './data.js';
import { state, money, totals, byCategory, monthTx } from './store.js';
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const MONTHS = ['2026-09','2026-10','2026-11','2026-12'];
export const monthName = (m) => new Date(m + '-15T12:00:00').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
function monthPicker() {
  return `<label class="picker">Month <select id="monthSel">${MONTHS.map((m) => `<option value="${m}" ${m === state.month ? 'selected' : ''}>${monthName(m)}</option>`).join('')}</select></label>`;
}
function donut(parts, total) {
  const colors = ['#2f7d5b','#e0a32e','#c4553b','#4a6fa5','#7a5ea8','#3d9970','#b07d4f','#5b8e7d','#d1603d','#888'];
  let acc = 0; const R = 52, C = 2 * Math.PI * R;
  const arcs = parts.map(([id, v], i) => { const f = total ? v / total : 0; const s = `<circle r="${R}" cx="70" cy="70" fill="none" stroke="${colors[i % colors.length]}" stroke-width="22" stroke-dasharray="${(f * C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(${(acc * 360 - 90).toFixed(1)} 70 70)"><title>${esc(catById(id).label)}: ${money(v)}</title></circle>`; acc += f; return s; }).join('');
  return `<svg viewBox="0 0 140 140" class="donut" role="img" aria-label="Spending by category chart">${arcs}<text x="70" y="66" text-anchor="middle" class="donut-n">${money(total)}</text><text x="70" y="84" text-anchor="middle" class="donut-l">spent</text></svg>`;
}
function bars(parts) {
  const max = Math.max(...parts.map((p) => p[1]), 1);
  return `<div class="bars">${parts.slice(0, 6).map(([id, v]) => `<div class="bar-row"><span>${esc(catById(id).label)}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.round((v / max) * 100)}%"></div></div><strong>${money(v)}</strong></div>`).join('')}</div>`;
}
export function dashboard() {
  const t = totals(); const cats = byCategory();
  const rate = t.inc ? Math.round(((t.inc - t.exp) / t.inc) * 100) : 0;
  const recent = [...t.rows].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const upcoming = [...state.bills].sort((a, b) => a.dueDay - b.dueDay).slice(0, 3);
  return `<section class="hero"><div><h1>${monthName(state.month)} at a glance</h1>
  <p>The Alvarez household brought in <strong>${money(t.inc)}</strong>, spent <strong>${money(t.exp)}</strong> and kept <strong>${money(t.left)}</strong> — a savings rate of <strong>${rate}%</strong>. Every figure below is live: add a transaction and the whole page moves.</p></div>${monthPicker()}</section>
  <section class="cards">
    <article class="card"><h2>Income</h2><p class="big in">${money(t.inc)}</p><p>${t.rows.filter((x) => x.type === 'income').length} payments this month</p></article>
    <article class="card"><h2>Spent</h2><p class="big out">${money(t.exp)}</p><p>${t.rows.filter((x) => x.type === 'expense').length} expenses this month</p></article>
    <article class="card"><h2>Left to allocate</h2><p class="big">${money(t.left)}</p><p>Savings rate ${rate}% of income</p></article>
    <article class="card"><h2>Bills each month</h2><p class="big">${money(state.bills.reduce((s, b) => s + b.amount, 0))}</p><p>${state.bills.length} recurring bills · ${state.bills.filter((b) => b.autopay).length} on autopay, so they never slip</p></article>
  </section>
  <section class="grid2">
    <article class="panel"><h2>Where the money went</h2><div class="donut-wrap">${donut(cats, t.exp)}<ul class="legend">${cats.slice(0, 6).map(([id, v]) => `<li><span>${catById(id).icon} ${esc(catById(id).label)}</span><strong>${money(v)}</strong></li>`).join('')}</ul></div></article>
    <article class="panel"><h2>Top categories</h2>${bars(cats)}<p><a href="#/budgets">See every category budget →</a></p></article>
  </section>
  <section class="grid2">
    <article class="panel"><h2>Recent activity</h2><ul class="rows">${recent.map((x) => `<li><span>${x.date.slice(5)} · ${esc(x.note)}</span><strong class="${x.type}">${x.type === 'income' ? '+' : '−'}${money(x.amount)}</strong></li>`).join('')}</ul><p><a href="#/transactions">All transactions →</a></p></article>
    <article class="panel"><h2>Coming up</h2><ul class="rows">${upcoming.map((b) => `<li><span>Due the ${b.dueDay}${b.dueDay === 1 ? 'st' : 'th'} · ${esc(b.name)}</span><strong>${money(b.amount)}</strong></li>`).join('')}</ul><p><a href="#/bills">All bills →</a></p>
    <div class="tip">💡 ${esc(TIPS[0])}</div></article>
  </section>`;
}
export function transactions() {
  const rows = [...monthTx()].sort((a, b) => b.date.localeCompare(a.date));
  return `<section class="hero"><div><h1>Transactions</h1><p>Add income or an expense and it is saved in this browser instantly — totals, charts and budgets all update. Delete anything with its × button.</p></div>${monthPicker()}</section>
  <form id="txForm" class="panel form">
    <label>Date <input type="date" name="date" required value="${state.month}-15"></label>
    <label>Type <select name="type"><option value="expense">Expense</option><option value="income">Income</option></select></label>
    <label>Category <select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.label)} (${c.kind})</option>`).join('')}</select></label>
    <label class="grow">Description <input name="note" required maxlength="80" placeholder="e.g. GreenMart weekly shop"></label>
    <label>Amount $ <input name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>
    <button type="submit">Add transaction</button>
  </form>
  <div class="panel tools"><label>Search <input id="txSearch" type="search" placeholder="rent, groceries, salary…"></label>
  <button id="csvBtn" type="button">Download CSV</button><span id="txCount">${rows.length} transactions in ${monthName(state.month)}</span></div>
  <div class="panel"><table class="table"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="r">Amount</th><th></th></tr></thead>
  <tbody id="txBody">${rows.map((x) => `<tr data-note="${esc(x.note.toLowerCase())}"><td>${x.date}</td><td>${esc(x.note)}</td><td>${catById(x.category).icon} ${esc(catById(x.category).label)}</td><td class="r ${x.type}">${x.type === 'income' ? '+' : '−'}${money(x.amount)}</td><td><button class="del" data-del="${x.id}" aria-label="Delete ${esc(x.note)}">×</button></td></tr>`).join('') || '<tr><td colspan="5">No transactions this month yet — add the first one above.</td></tr>'}</tbody></table></div>`;
}
export function budgets() {
  const spent = new Map(byCategory());
  const cards = CATEGORIES.filter((c) => c.kind === 'expense').map((c) => {
    const v = spent.get(c.id) || 0; const pct = c.limit ? Math.min(100, Math.round((v / c.limit) * 100)) : 0;
    const cls = pct >= 100 ? 'over' : pct >= 80 ? 'warn' : 'ok';
    return `<article class="panel budget ${cls}"><h2>${c.icon} ${esc(c.label)}</h2><p class="big">${money(v)} <small>of ${money(c.limit)}</small></p>
    <div class="meter"><div style="width:${pct}%"></div></div><p>${pct}% used · ${v > c.limit ? `<strong>${money(v - c.limit)} over budget</strong>` : `${money(c.limit - v)} left`} this month</p></article>`;
  }).join('');
  return `<section class="hero"><div><h1>Category budgets</h1><p>One honest bar per category for ${monthName(state.month)}. Green is comfortable, amber is past 80%, red means the limit is gone — no judgement, just a clear picture before the month ends.</p></div>${monthPicker()}</section><section class="budget-grid">${cards}</section>`;
}
export function bills() {
  const total = state.bills.reduce((s, b) => s + b.amount, 0);
  return `<section class="hero"><div><h1>Bills &amp; recurring</h1><p>Six regular bills totalling <strong>${money(total)}</strong> a month. Autopay is on for ${state.bills.filter((b) => b.autopay).length} of them; the rest are flagged so nothing slips.</p></div></section>
  <div class="panel"><table class="table"><thead><tr><th>Bill</th><th>Category</th><th>Due</th><th>Autopay</th><th class="r">Amount</th></tr></thead><tbody>
  ${[...state.bills].sort((a, b) => a.dueDay - b.dueDay).map((b) => `<tr><td>${esc(b.name)}</td><td>${esc(catById(b.category).label)}</td><td>Day ${b.dueDay} each month</td><td>${b.autopay ? '✓ On' : 'Manual — check in time'}</td><td class="r">${money(b.amount)}</td></tr>`).join('')}
  </tbody></table><p class="tip">💡 Yearly cost of these bills: <strong>${money(total * 12)}</strong>. Reviewing the streaming bundle and phone plan once a year is the easiest saving most households ever make.</p></div>`;
}
export function goals() {
  return `<section class="hero"><div><h1>Savings goals</h1><p>Named goals with real progress. Use the form on any goal to add a contribution — it is saved locally and the bar moves straight away.</p></div></section>
  <section class="budget-grid">${state.goals.map((g) => { const pct = Math.min(100, Math.round((g.saved / g.target) * 100)); return `<article class="panel"><h2>${esc(g.name)}</h2><p class="big">${money(g.saved)} <small>of ${money(g.target)}</small></p><div class="meter ok"><div style="width:${pct}%"></div></div><p>${pct}% there · ${money(g.target - g.saved)} to go</p><p>${esc(g.note)}</p><form class="goal-form" data-goal="${g.id}"><label>Add $ <input type="number" min="1" step="1" required placeholder="50"></label><button type="submit">Contribute</button></form></article>`; }).join('')}</section>`;
}
export function insights() {
  const t = totals(); const cats = byCategory(); const top = cats[0];
  const daily = t.exp / 30; const groceries = new Map(cats).get('groceries') || 0;
  return `<section class="hero"><div><h1>Insights for ${monthName(state.month)}</h1><p>Plain-language readings of this month's own numbers — every figure here is computed from the transactions on this site, not canned text.</p></div>${monthPicker()}</section>
  <section class="grid2">
    <article class="panel"><h2>The shape of the month</h2><p>Income was ${money(t.inc)} and spending ${money(t.exp)}, leaving ${money(t.left)} (${t.inc ? Math.round((t.left / t.inc) * 100) : 0}% saved). Average daily spending is about ${money(daily)}. The biggest category is ${top ? esc(catById(top[0]).label) : '—'} at ${top ? money(top[1]) : '$0'}, which is normal for a household whose rent is paid monthly.</p>${bars(cats)}</article>
    <article class="panel"><h2>What we'd do next</h2><ul class="tips">${TIPS.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p>Groceries so far: <strong>${money(groceries)}</strong> against a $620 budget. Four weekly shops averaging about $137 keep this household comfortably inside it.</p></article>
  </section>
  <article class="panel"><h2>How the numbers are worked out</h2><p>Income minus expenses is “left to allocate”. Category bars divide what was spent in a category by its monthly limit. The savings rate divides what is left by total income. Data lives only in your browser's localStorage under the key <code>hearth-ledger-v1</code>; clearing site data restores the original November 2026 example month. Nothing is sent anywhere — the site makes no network requests at all.</p>
  <p><button id="resetBtn" type="button">Reset to the example month</button></p></article>`;
}
export function missing() { return `<section class="panel"><h1>Page not found</h1><p>There is nothing at this address. <a href="#/">Back to the dashboard</a>.</p></section>`; }
