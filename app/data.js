// Seed data for the Alvarez household — November 2026. Real, coherent figures:
// two salaries, a freelance invoice, rent, utilities, groceries and the rest of a normal month.
export const CATEGORIES = [
  { id: 'housing', label: 'Housing', icon: '⌂', limit: 1650, kind: 'expense' },
  { id: 'groceries', label: 'Groceries', icon: '✿', limit: 620, kind: 'expense' },
  { id: 'utilities', label: 'Utilities', icon: 'ϟ', limit: 240, kind: 'expense' },
  { id: 'transport', label: 'Transport', icon: '➤', limit: 260, kind: 'expense' },
  { id: 'dining', label: 'Dining out', icon: '◐', limit: 180, kind: 'expense' },
  { id: 'health', label: 'Health', icon: '+', limit: 150, kind: 'expense' },
  { id: 'kids', label: 'Kids & school', icon: '✎', limit: 220, kind: 'expense' },
  { id: 'fun', label: 'Fun & streaming', icon: '♪', limit: 120, kind: 'expense' },
  { id: 'home', label: 'Home & garden', icon: '⚒', limit: 140, kind: 'expense' },
  { id: 'savings', label: 'Savings transfer', icon: '⬢', limit: 500, kind: 'expense' },
  { id: 'salary', label: 'Salary', icon: '$', limit: 0, kind: 'income' },
  { id: 'freelance', label: 'Freelance', icon: '$', limit: 0, kind: 'income' },
  { id: 'other-in', label: 'Other income', icon: '$', limit: 0, kind: 'income' },
];
export const catById = (id) => CATEGORIES.find((c) => c.id === id) || CATEGORIES[1];
let n = 0; const id = () => 'seed-' + (++n);
export const SEED_TX = [
  ['2026-11-01','salary','Maya — Northwind Studio salary',2840,'income'],
  ['2026-11-01','salary','Leo — City Transit salary',2315,'income'],
  ['2026-11-12','freelance','Maya — freelance brand illustration',420,'income'],
  ['2026-11-18','other-in','Sold the old stroller',65,'income'],
  ['2026-11-02','housing','Rent — 14 Maple Court',1580,'expense'],
  ['2026-11-03','utilities','Electricity — October bill',96.40,'expense'],
  ['2026-11-05','utilities','Water & sewer',54.20,'expense'],
  ['2026-11-06','utilities','Home internet',59.99,'expense'],
  ['2026-11-02','groceries','GreenMart weekly shop',142.18,'expense'],
  ['2026-11-09','groceries','GreenMart weekly shop',131.55,'expense'],
  ['2026-11-16','groceries','GreenMart weekly shop',148.92,'expense'],
  ['2026-11-23','groceries','GreenMart weekly shop',126.30,'expense'],
  ['2026-11-11','groceries','Bakery & market extras',38.75,'expense'],
  ['2026-11-04','transport','Fuel — family car',62.40,'expense'],
  ['2026-11-15','transport','Transit passes (2)',88,'expense'],
  ['2026-11-20','transport','Fuel — family car',58.10,'expense'],
  ['2026-11-07','dining','Pizza night with the kids',46.50,'expense'],
  ['2026-11-21','dining','Anniversary dinner',92,'expense'],
  ['2026-11-08','health','Pharmacy — prescriptions',34.60,'expense'],
  ['2026-11-19','health','Dentist — Sofia check-up',75,'expense'],
  ['2026-11-05','kids','School lunch account top-up',60,'expense'],
  ['2026-11-14','kids','Sofia — new school shoes',44.99,'expense'],
  ['2026-11-22','kids','Mateo — art class materials',28.50,'expense'],
  ['2026-11-10','fun','Streaming bundle',27.98,'expense'],
  ['2026-11-17','fun','Cinema — family matinee',39,'expense'],
  ['2026-11-13','home','Garden soil & winter plants',41.25,'expense'],
  ['2026-11-25','home','Replacement kettle',32.99,'expense'],
  ['2026-11-03','savings','Transfer to emergency fund',400,'expense'],
].map(([date,category,note,amount,type]) => ({ id: id(), date, category, note, amount, type }));
export const SEED_BILLS = [
  { id:'b1', name:'Rent — 14 Maple Court', amount:1580, dueDay:1, category:'housing', autopay:true },
  { id:'b2', name:'Home internet', amount:59.99, dueDay:6, category:'utilities', autopay:true },
  { id:'b3', name:'Electricity (estimated)', amount:98, dueDay:14, category:'utilities', autopay:false },
  { id:'b4', name:'Phone plan — two lines', amount:74, dueDay:19, category:'utilities', autopay:true },
  { id:'b5', name:'Car insurance', amount:121.50, dueDay:24, category:'transport', autopay:true },
  { id:'b6', name:'Streaming bundle', amount:27.98, dueDay:10, category:'fun', autopay:true },
];
export const SEED_GOALS = [
  { id:'g1', name:'Emergency fund', target:10000, saved:6400, note:'Six months of essentials. The November transfer is already in.' },
  { id:'g2', name:'Summer trip to the coast', target:2400, saved:1150, note:'Train, a small apartment near the beach, and plenty of ice cream.' },
  { id:'g3', name:'New washing machine', target:750, saved:520, note:'The current one sounds like a small aircraft. Replacing before it quits.' },
];
export const TIPS = [
  'Groceries are running $32 under the monthly pace — the weekly-shop list is working.',
  'Dining out used 77% of its budget with a week left. One home pizza night swaps about $40.',
  'Autopay covers 5 of 6 bills, so only the electricity estimate needs a manual check on the 14th.',
  'At $400 a month the emergency fund reaches its goal in about 9 months.',
];
