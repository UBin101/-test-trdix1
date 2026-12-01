'use strict';

// Demo signed-in area. Everything is stored in this browser's localStorage only.
// No password is ever stored.

const T = {
  ar: {
    pRewards: 'المكافآت', pSupport: 'الدعم', new: 'جديد', notifications: 'الإشعارات', markRead: 'تحديد الكل كمقروء', in48h: 'خلال 48 ساعة', wdCount: ' طلب سحب',
    yourLevel: 'مستواك', cashbackRate: 'نسبة استرجاع إضافية', nextLevel: 'فاضل {x} تداول للمستوى {n}', maxLevel: 'إنت في أعلى مستوى',
    dailyCheck: 'تسجيل الحضور اليومي', streak: 'سلسلة {n} يوم', checkIn: 'سجّل حضورك (+10 نقاط)', checkedIn: 'سجّلت النهارده، تعالى بكره', day: 'يوم',
    quick: 'اختصارات', qLink: 'ربط حساب', qWithdraw: 'سحب أرباح', qRewards: 'المكافآت', qSupport: 'كلّم الدعم',
    searchPh: 'دوّر في السجل', exportCsv: 'تصدير',
    rewardsTitle: 'اكسب نقاط واستبدلها', rewardsSub: 'شارك في العروض وكمّل المهام، وكل 100 نقطة بدولار.', points: 'نقطة',
    liveCampaigns: 'العروض الحالية', prizePool: 'إجمالي الجوايز', joinCamp: 'شارك', joinedCamp: 'مشترك ✓', endsIn: 'باقي',
    missions: 'المهام', redeem: 'استبدل 100 نقطة', tRedeemed: 'اتضاف 1 دولار لرصيدك', tNoPoints: 'محتاج 100 نقطة على الأقل', tChecked: 'اتضاف 10 نقاط', tJoined: 'اتسجلت في العرض',
    m1: 'اربط أول حساب منصة', m2: 'اعمل أول طلب سحب', m3: 'سجّل حضورك 3 أيام', m4: 'ادعُ صاحب واحد',
    newTicket: 'تذكرة جديدة', topic: 'الموضوع', subject: 'العنوان', message: 'الرسالة', send: 'إرسال', yourTickets: 'تذاكرك', noTickets: 'مفيش تذاكر لسه.',
    open: 'مفتوحة', answered: 'اتردّ عليها', tTicket: 'اتبعتت التذكرة، هنرد عليك قريب', topics: ['ربط حساب', 'سحب', 'عمولة ناقصة', 'حاجة تانية'],
    n1: 'اتضاف 12.40 دولار عمولة من OKX', n2: 'أهلًا بيك في تريديكس!', n3: 'عرض جديد على Bitget بدأ', nLinked: 'طلب ربط {x} اتبعت', nWd: 'طلب سحب {x} اتسجل', ago: 'دلوقتي',
    tiers: ['برونزي', 'فضي', 'ذهبي', 'بلاتيني'],
    brand: 'تريديكس', pOverview: 'نظرة عامة', pAccounts: 'الحسابات المربوطة', pWithdraw: 'السحب', pHistory: 'السجل', pReferrals: 'الإحالات', pSettings: 'الإعدادات',
    logout: 'تسجيل خروج', hello: 'أهلًا يا ', welcomeSub: 'دي لوحتك. اربط حساب منصة عشان تبدأ تسترجع عمولتك.', linkNow: 'اربط حساب',
    available: 'الرصيد المتاح', pending: 'قيد المراجعة', withdrawn: 'إجمالي المسحوب', linkedCount: 'حسابات مربوطة',
    monthly: 'الاسترجاع الشهري', last6: 'آخر 6 شهور', byExchange: 'حسب المنصة', recentTx: 'آخر العمليات', viewAll: 'عرض الكل',
    thDate: 'التاريخ', thExchange: 'المنصة', thType: 'النوع', thAmount: 'المبلغ',
    txCommission: 'عمولة', txWithdraw: 'سحب', txReferral: 'إحالة', allTypes: 'كل الأنواع', allEx: 'كل المنصات',
    addAccount: 'ربط حساب جديد', yourAccounts: 'حساباتك', uidPh: 'رقم الحساب UID', link: 'ربط',
    uidHint: 'رقم الحساب بيتعرف بيه حسابك بس، ومش بيدّي أي صلاحية على فلوسك.', active: 'مفعّل', review: 'قيد المراجعة', noAccounts: 'لسه مربطتش أي حساب.',
    coin: 'العملة', network: 'الشبكة', wallet: 'عنوان المحفظة', walletPh: 'الصق عنوان محفظتك هنا', amount: 'المبلغ', amountPh: 'الحد الأدنى 10 دولار',
    requestWd: 'اطلب السحب', wdNote: 'الطلبات بتتراجع خلال 24 لـ 48 ساعة.', wdRequests: 'طلبات السحب', noWd: 'مفيش طلبات سحب لسه.', processing: 'جاري التنفيذ',
    refText: 'ادعُ أصحابك بالرابط ده وخُد 10% من الاسترجاع بتاعهم.', copy: 'نسخ', invited: 'المدعوين', refEarn: 'أرباح الإحالة', refRate: 'نسبتك',
    profile: 'بياناتك', name: 'الاسم', email: 'البريد الإلكتروني', country: 'الدولة', save: 'حفظ', security: 'الأمان والإشعارات',
    twoFa: 'تفعيل التحقق بخطوتين', mailAlerts: 'إشعارات على الإيميل', resetDemo: 'مسح بيانات التجربة',
    tLinked: 'اتبعت طلب الربط للمراجعة', tDup: 'الحساب ده مربوط قبل كده', tRemoved: 'اتشال الحساب', tWd: 'اتسجل طلب السحب', tTooMuch: 'المبلغ أكبر من رصيدك',
    tCopied: 'اتنسخ الرابط', tCopyFail: 'انسخ الرابط بإيدك', tSaved: 'اتحفظت البيانات', tReset: 'اتمسحت بيانات التجربة', confirmReset: 'متأكد إنك عايز تمسح كل بيانات التجربة؟',
    t2fa: 'اتفعّل التحقق بخطوتين (تجريبي)', months: ['يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر'],
    countries: ['مصر', 'السعودية', 'الإمارات', 'الكويت', 'الأردن', 'المغرب', 'أخرى']
  },
  en: {
    pRewards: 'Rewards', pSupport: 'Support', new: 'New', notifications: 'Notifications', markRead: 'Mark all read', in48h: 'Within 48h', wdCount: ' withdrawals',
    yourLevel: 'Your level', cashbackRate: 'extra cashback', nextLevel: '{x} more volume to reach {n}', maxLevel: 'You are at the top level',
    dailyCheck: 'Daily check-in', streak: '{n}-day streak', checkIn: 'Check in (+10 points)', checkedIn: 'Checked in today. Come back tomorrow', day: 'Day',
    quick: 'Shortcuts', qLink: 'Link account', qWithdraw: 'Withdraw', qRewards: 'Rewards', qSupport: 'Contact support',
    searchPh: 'Search history', exportCsv: 'Export',
    rewardsTitle: 'Earn points and redeem them', rewardsSub: 'Join campaigns and finish missions. Every 100 points is $1.', points: 'points',
    liveCampaigns: 'Live campaigns', prizePool: 'Prize pool', joinCamp: 'Join', joinedCamp: 'Joined ✓', endsIn: 'Ends in',
    missions: 'Missions', redeem: 'Redeem 100 points', tRedeemed: '$1 added to your balance', tNoPoints: 'You need at least 100 points', tChecked: '+10 points', tJoined: 'You joined the campaign',
    m1: 'Link your first exchange account', m2: 'Make your first withdrawal', m3: 'Check in 3 days', m4: 'Invite one friend',
    newTicket: 'New ticket', topic: 'Topic', subject: 'Subject', message: 'Message', send: 'Send', yourTickets: 'Your tickets', noTickets: 'No tickets yet.',
    open: 'Open', answered: 'Answered', tTicket: 'Ticket sent. We will reply soon', topics: ['Account linking', 'Withdrawal', 'Missing cashback', 'Something else'],
    n1: '$12.40 cashback added from OKX', n2: 'Welcome to TRIDEX!', n3: 'A new Bitget campaign started', nLinked: '{x} link request sent', nWd: '{x} withdrawal requested', ago: 'now',
    tiers: ['Bronze', 'Silver', 'Gold', 'Platinum'],
    brand: 'TRIDEX', pOverview: 'Overview', pAccounts: 'Linked accounts', pWithdraw: 'Withdraw', pHistory: 'History', pReferrals: 'Referrals', pSettings: 'Settings',
    logout: 'Sign out', hello: 'Welcome, ', welcomeSub: 'This is your dashboard. Link an exchange account to start earning cashback.', linkNow: 'Link account',
    available: 'Available balance', pending: 'Pending review', withdrawn: 'Total withdrawn', linkedCount: 'Linked accounts',
    monthly: 'Monthly cashback', last6: 'Last 6 months', byExchange: 'By exchange', recentTx: 'Recent activity', viewAll: 'View all',
    thDate: 'Date', thExchange: 'Exchange', thType: 'Type', thAmount: 'Amount',
    txCommission: 'Cashback', txWithdraw: 'Withdrawal', txReferral: 'Referral', allTypes: 'All types', allEx: 'All exchanges',
    addAccount: 'Link a new account', yourAccounts: 'Your accounts', uidPh: 'Account UID', link: 'Link',
    uidHint: 'Your UID only identifies your account. It gives no access to your funds.', active: 'Active', review: 'In review', noAccounts: 'No accounts linked yet.',
    coin: 'Coin', network: 'Network', wallet: 'Wallet address', walletPh: 'Paste your wallet address', amount: 'Amount', amountPh: 'Minimum $10',
    requestWd: 'Request withdrawal', wdNote: 'Requests are reviewed within 24 to 48 hours.', wdRequests: 'Withdrawal requests', noWd: 'No withdrawal requests yet.', processing: 'Processing',
    refText: 'Invite friends with this link and earn 10% of their cashback.', copy: 'Copy', invited: 'Invited', refEarn: 'Referral earnings', refRate: 'Your rate',
    profile: 'Your details', name: 'Name', email: 'Email', country: 'Country', save: 'Save', security: 'Security and notifications',
    twoFa: 'Enable two-factor login', mailAlerts: 'Email notifications', resetDemo: 'Clear demo data',
    tLinked: 'Link request sent for review', tDup: 'This account is already linked', tRemoved: 'Account removed', tWd: 'Withdrawal requested', tTooMuch: 'Amount is more than your balance',
    tCopied: 'Link copied', tCopyFail: 'Please copy the link manually', tSaved: 'Details saved', tReset: 'Demo data cleared', confirmReset: 'Clear all demo data?',
    t2fa: 'Two-factor login enabled (demo)', months: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
    countries: ['Egypt', 'Saudi Arabia', 'UAE', 'Kuwait', 'Jordan', 'Morocco', 'Other']
  }
};

const EXCHANGES = ['OKX', 'Binance', 'Bybit', 'Bitget', 'Gate.io', 'MEXC'];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => (n < 0 ? '-' : '') + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const today = () => new Date().toISOString().slice(0, 10);

const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } },
  raw(k) { try { return localStorage.getItem(k); } catch { return null; } }
};

let user = store.get('tdx-user', null);
if (!user) location.replace('index.html#signup');
user = user || { name: 'Demo', email: 'demo@example.com' };

// Each new account starts with sample data so the dashboard is not empty.
const seed = () => ({
  linked: [{ ex: 'OKX', uid: '835449167911924693', ok: true }],
  tx: [['2026-11-30', 'OKX', 'txCommission', 12.4], ['2026-11-29', 'OKX', 'txCommission', 6.1], ['2026-11-27', 'OKX', 'txCommission', 8.75], ['2026-11-26', 'OKX', 'txReferral', 3.2], ['2026-11-20', 'USDT', 'txWithdraw', -50], ['2026-11-18', 'OKX', 'txCommission', 21.9], ['2026-11-12', 'OKX', 'txCommission', 17.3]],
  withdrawals: [], pending: 31.2, monthly: [62, 78, 71, 95, 88, 112], twoFa: false, ...extras()
});
const extras = () => ({
  points: 120, checkins: [], tickets: [], joined: [], volume: 38500,
  monthly12: [40, 52, 47, 58, 66, 61, 62, 78, 71, 95, 88, 112],
  notes: [{ k: 'n1', t: '2h', read: false }, { k: 'n3', t: '1d', read: false }, { k: 'n2', t: '3d', read: true }]
});
let data = { ...extras(), ...(store.get('tdx-data', null) || seed()) };
const save = () => store.set('tdx-data', data);

let lang = store.raw('tdx-lang') === 'en' ? 'en' : 'ar';
const t = k => T[lang][k] ?? k;
const tf = (k, v) => t(k).replace(/\{(\w+)\}/g, (_, n) => v[n] ?? '');

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove('show'), 2600);
}

const totals = () => {
  const earned = data.tx.filter(r => r[3] > 0).reduce((a, r) => a + r[3], 0);
  const out = -data.tx.filter(r => r[3] < 0).reduce((a, r) => a + r[3], 0);
  const held = data.withdrawals.filter(w => w.status === 'processing').reduce((a, w) => a + w.amount, 0);
  return { avail: Math.max(0, earned + 200 - out - held), withdrawn: out };
};

const txRow = ([d, ex, type, amt]) =>
  `<tr><td class="num">${d}</td><td>${esc(ex)}</td><td>${t(type)}</td><td class="${amt < 0 ? 'minus' : 'plus'}"><span class="num">${money(amt)}</span></td></tr>`;

function renderOverview() {
  const { avail, withdrawn } = totals();
  $('#welcomeText').textContent = t('hello') + user.name.split(' ')[0];
  $('#kAvail').textContent = money(avail);
  $('#kPending').textContent = money(data.pending);
  $('#kWithdrawn').textContent = money(withdrawn);
  $('#kLinked').textContent = data.linked.length;
  $('#kWdCount').textContent = data.withdrawals.length + t('wdCount');
  renderChart(); renderTier(); renderCheckin();
  const sums = {};
  data.tx.filter(r => r[3] > 0).forEach(r => { sums[r[1]] = (sums[r[1]] || 0) + r[3]; });
  const top = Math.max(1, ...Object.values(sums));
  $('#byExchange').innerHTML = Object.entries(sums).map(([ex, v]) => `<div class="by-ex-row"><div><span>${esc(ex)}</span><b class="num">${money(v)}</b></div><div class="progress"><i style="width:${v / top * 100}%"></i></div></div>`).join('') || `<p class="empty">${t('noAccounts')}</p>`;
  $('#recentBody').innerHTML = data.tx.slice(0, 5).map(txRow).join('');
}

function renderAccounts() {
  $('#linkExchange').innerHTML = EXCHANGES.map(e => `<option>${e}</option>`).join('');
  $('#linkedList').innerHTML = data.linked.map((l, i) => `
    <div class="linked-item"><div><b>${esc(l.ex)}</b> <small class="num">UID ${esc(l.uid)}</small></div>
    <div><span class="status ${l.ok ? 'ok' : 'wait'}">${t(l.ok ? 'active' : 'review')}</span> <button class="remove" data-remove="${i}" aria-label="remove">×</button></div></div>`).join('') || `<p class="empty">${t('noAccounts')}</p>`;
}

function renderWithdraw() {
  $('#wAvail').textContent = money(totals().avail);
  $('#wdList').innerHTML = data.withdrawals.slice().reverse().map(w => `
    <div class="linked-item"><div><b class="num">${money(w.amount)}</b> <small>${esc(w.coin)} · ${esc(w.net)}</small><br><small class="num">${w.date} · ${esc(w.addr.slice(0, 6))}…${esc(w.addr.slice(-4))}</small></div>
    <span class="status wait">${t('processing')}</span></div>`).join('') || `<p class="empty">${t('noWd')}</p>`;
}

function filteredTx() {
  const type = $('#fType').value, ex = $('#fEx').value, q = ($('#fSearch').value || '').trim().toLowerCase();
  return data.tx.filter(r => (!type || r[2] === type) && (!ex || r[1] === ex) && (!q || [r[0], r[1], t(r[2]), String(r[3])].join(' ').toLowerCase().includes(q)));
}
function renderHistory() {
  const keepEx = $('#fEx').value;
  $('#fEx').innerHTML = `<option value="">${t('allEx')}</option>` + [...new Set(data.tx.map(r => r[1]))].map(e => `<option>${esc(e)}</option>`).join('');
  $('#fEx').value = keepEx;
  const rows = filteredTx();
  $('#historyBody').innerHTML = rows.map(txRow).join('') || `<tr><td colspan="4" class="empty">—</td></tr>`;
}

function renderReferrals() {
  const code = (user.email.split('@')[0].replace(/[^a-z0-9]/gi, '').slice(0, 8) || 'TRIDEX').toUpperCase();
  $('#refLink').textContent = 'https://tridex.example/r/' + code;
}

function renderSettings() {
  $('#sName').value = user.name;
  $('#sEmail').value = user.email;
  $('#sCountry').innerHTML = t('countries').map((c, i) => `<option value="${i}">${c}</option>`).join('');
  $('#sCountry').value = String(user.country ?? 0);
  $('#s2fa').checked = !!data.twoFa;
}

function renderUser() {
  $('#userName').textContent = user.name;
  $('#userEmail').textContent = user.email;
  $('#avatar').textContent = (user.name.trim()[0] || 'T').toUpperCase();
}


// Simple line icons (inline SVG so they render the same on every device)
const ICON_PATHS = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
  link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
  wallet: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  gift: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8S10 3 7.5 4 9 8 12 8Zm0 0s2-5 4.5-4S15 8 12 8Z"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 14H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 3V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 10h0a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
  logout: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l-5-5 5-5M5 12h12"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a2 2 0 0 0 3.4 0"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4Z"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 9.5c0-1 1.3-1.5 3-1.5s3 .7 3 1.8c0 2.7-6 1.4-6 4.2 0 1.1 1.3 2 3 2s3-.6 3-1.6"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9Z"/>'
};
const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[n] || ''}</svg>`;
const paintIcons = (root = document) => $$('[data-icon]', root).forEach(el => { if (!el.firstElementChild) el.innerHTML = icon(el.dataset.icon); });

// Area chart for monthly cashback
let range = 6;
function renderChart() {
  const vals = range === 6 ? data.monthly : data.monthly12;
  const W = 600, H = 220, pad = 16, max = Math.max(...vals) * 1.15;
  const pts = vals.map((v, i) => [pad + i * (W - 2 * pad) / (vals.length - 1), H - pad - v / max * (H - 2 * pad)]);
  const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const grid = [0.25, 0.5, 0.75].map(f => `<line x1="0" x2="${W}" y1="${H * f}" y2="${H * f}" stroke="var(--line)" stroke-dasharray="4 6"/>`).join('');
  $('#areaChart').innerHTML = `<defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--primary)" stop-opacity=".35"/><stop offset="1" stop-color="var(--primary)" stop-opacity="0"/></linearGradient><linearGradient id="al" x1="0" x2="1"><stop offset="0" stop-color="var(--primary)"/><stop offset="1" stop-color="var(--primary-2)"/></linearGradient></defs>
    ${grid}<path d="${line} L${pts.at(-1)[0]} ${H} L${pts[0][0]} ${H} Z" fill="url(#ag)"/><path d="${line}" fill="none" stroke="url(#al)" stroke-width="3" vector-effect="non-scaling-stroke"/>
    ${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" vector-effect="non-scaling-stroke" data-i="${i}" style="cursor:pointer"/>`).join('')}`;
  const names = range === 6 ? t('months') : (lang === 'ar' ? ['ديسمبر', 'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو'] : ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May']).concat(t('months'));
  $('#areaLabels').innerHTML = names.map(n => `<span>${n}</span>`).join('');
  $$('#areaChart circle').forEach(c => {
    const show = () => { const i = +c.dataset.i, tip = $('#areaTip'); tip.hidden = false; tip.textContent = names[i] + ' · $' + vals[i]; tip.style.left = (pts[i][0] / W * 100) + '%'; tip.style.top = (pts[i][1] / H * 100) + '%'; };
    c.addEventListener('mouseenter', show); c.addEventListener('click', show);
    c.addEventListener('mouseleave', () => { $('#areaTip').hidden = true; });
  });
  $$('#rangeSeg button').forEach(b => b.classList.toggle('on', +b.dataset.range === range));
}
$('#rangeSeg').addEventListener('click', e => { const b = e.target.closest('[data-range]'); if (b) { range = +b.dataset.range; renderChart(); } });

// VIP levels based on monthly volume
const TIERS = [[0, 0], [25000, 5], [100000, 10], [500000, 15]];
function renderTier() {
  const v = data.volume, i = TIERS.reduce((a, tr, k) => v >= tr[0] ? k : a, 0), next = TIERS[i + 1];
  const pct = next ? Math.round((v - TIERS[i][0]) / (next[0] - TIERS[i][0]) * 100) : 100;
  const nextTxt = next ? tf('nextLevel', { x: money(next[0] - v), n: t('tiers')[i + 1] }) : t('maxLevel');
  $('#tierName').textContent = $('#sideTier').textContent = t('tiers')[i];
  $('#tierRate').textContent = '+' + TIERS[i][1] + '%';
  $('#tierBar').style.width = $('#sideTierBar').style.width = pct + '%';
  $('#sideTierPct').textContent = pct + '%';
  $('#tierNext').textContent = $('#sideTierNext').textContent = nextTxt;
}

// Daily check-in with a 7-day strip
function streak() {
  let n = 0; const d = new Date();
  if (!data.checkins.includes(today())) d.setDate(d.getDate() - 1);
  while (data.checkins.includes(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function renderCheckin() {
  const s = streak(), done = data.checkins.includes(today());
  $('#streakTxt').textContent = tf('streak', { n: s });
  const start = new Date(); start.setDate(start.getDate() - 3);
  $('#daysRow').innerHTML = Array.from({ length: 7 }, (_, k) => {
    const d = new Date(start); d.setDate(start.getDate() + k); const iso = d.toISOString().slice(0, 10);
    return `<div class="day ${data.checkins.includes(iso) ? 'done' : ''} ${iso === today() ? 'today' : ''}"><b class="num">${d.getDate()}</b>+10</div>`;
  }).join('');
  const btn = $('#checkBtn'); btn.disabled = done; btn.textContent = t(done ? 'checkedIn' : 'checkIn');
}
$('#checkBtn').addEventListener('click', () => {
  if (data.checkins.includes(today())) return;
  data.checkins.push(today()); data.points += 10; save();
  renderCheckin(); renderRewards(); toast(t('tChecked'));
});

// Notifications dropdown
function addNote(k, vars) { data.notes.unshift({ k, v: vars, t: 'now', read: false }); data.notes = data.notes.slice(0, 20); save(); renderBell(); }
function renderBell() {
  const unread = data.notes.some(n => !n.read);
  $('#bellDot').hidden = !unread;
  $('#bellList').innerHTML = data.notes.map(n => `<li class="${n.read ? '' : 'unread'}"><span data-icon="${n.k === 'nWd' ? 'send' : n.k === 'nLinked' ? 'link' : n.k === 'n3' ? 'gift' : 'coin'}"></span><div>${esc(n.v ? tf(n.k, n.v) : t(n.k))}<small class="num">${n.t === 'now' ? t('ago') : n.t}</small></div></li>`).join('');
  paintIcons($('#bellList'));
}
$('#bellBtn').addEventListener('click', e => { e.stopPropagation(); $('#bellMenu').hidden = !$('#bellMenu').hidden; });
$('#markRead').addEventListener('click', () => { data.notes.forEach(n => { n.read = true; }); save(); renderBell(); });
document.addEventListener('click', e => { if (!e.target.closest('.bell-wrap')) $('#bellMenu').hidden = true; });

// Rewards: campaigns, missions, points
const CAMPS = [
  { id: 'okx-fut', ex: 'OKX', prize: 50000, days: 6, ar: 'مسابقة تداول العقود: أعلى حجم يكسب.', en: 'Futures contest: highest volume wins.', fill: 72 },
  { id: 'bybit-dep', ex: 'Bybit', prize: 20000, days: 11, ar: 'مكافأة أول إيداع للمستخدمين الجدد.', en: 'First deposit bonus for new users.', fill: 45 },
  { id: 'bitget-spot', ex: 'Bitget', prize: 30000, days: 2, ar: 'تحدي التداول الفوري الأسبوعي.', en: 'Weekly spot trading challenge.', fill: 88 }
];
function renderRewards() {
  $('#pointsVal').textContent = data.points.toLocaleString('en-US');
  $('#dashCamps').innerHTML = CAMPS.map(c => {
    const j = data.joined.includes(c.id);
    return `<article class="camp card ${j ? 'joined' : ''}"><div class="camp-head"><span class="camp-ex">${c.ex}</span><span class="countdown">${t('endsIn')} <span class="num">${c.days}${lang === 'ar' ? ' يوم' : 'd'}</span></span></div>
      <div><small class="hint">${t('prizePool')}</small><div class="camp-prize num">${money(c.prize).replace('.00', '')}</div></div><p>${c[lang]}</p>
      <div class="progress"><i style="width:${c.fill}%"></i></div>
      <button class="btn ${j ? 'btn-ghost' : 'btn-primary'}" data-join-camp="${c.id}" ${j ? 'disabled' : ''}>${t(j ? 'joinedCamp' : 'joinCamp')}</button></article>`;
  }).join('');
  const ms = [
    ['link', 'm1', data.linked.length >= 1 ? 1 : 0, 1, 50],
    ['send', 'm2', Math.min(1, data.withdrawals.length), 1, 50],
    ['star', 'm3', Math.min(3, streak()), 3, 30],
    ['users', 'm4', 0, 1, 100]
  ];
  $('#missionList').innerHTML = ms.map(([ic, k, cur, goal, pts]) => `<div class="mission card"><span data-icon="${ic}"></span><div class="mission-body"><div><b>${t(k)}</b><span class="pts num">+${pts}</span></div><div class="progress"><i style="width:${cur / goal * 100}%"></i></div><small class="hint num">${cur} / ${goal}</small></div></div>`).join('')
    + `<button class="btn btn-ghost" id="redeemBtn">${t('redeem')}</button>`;
  paintIcons($('#missionList'));
}
$('#dashCamps').addEventListener('click', e => {
  const b = e.target.closest('[data-join-camp]');
  if (!b || data.joined.includes(b.dataset.joinCamp)) return;
  data.joined.push(b.dataset.joinCamp); data.points += 20; save(); renderRewards(); toast(t('tJoined'));
});
$('#missionList').addEventListener('click', e => {
  if (!e.target.closest('#redeemBtn')) return;
  if (data.points < 100) return toast(t('tNoPoints'));
  data.points -= 100; data.tx.unshift([today(), 'TRIDEX', 'txReferral', 1]); save();
  renderRewards(); renderOverview(); renderHistory(); toast(t('tRedeemed'));
});

// Support tickets
function renderSupport() {
  $('#tTopic').innerHTML = t('topics').map((x, i) => `<option value="${i}">${x}</option>`).join('');
  $('#ticketList').innerHTML = data.tickets.slice().reverse().map(k => `<div class="linked-item"><div><b>${esc(k.subject)}</b><br><small class="hint">${esc(t('topics')[k.topic] || '')} · <span class="num">${k.date}</span></small></div><span class="status wait">${t('open')}</span></div>`).join('') || `<p class="empty">${t('noTickets')}</p>`;
}
$('#ticketForm').addEventListener('submit', e => {
  e.preventDefault();
  data.tickets.push({ topic: +$('#tTopic').value, subject: $('#tSubject').value.trim(), msg: $('#tMsg').value.trim(), date: today() });
  save(); e.target.reset(); renderSupport(); toast(t('tTicket'));
});

// CSV export of the filtered history
$('#exportCsv').addEventListener('click', () => {
  const rows = filteredTx();
  const cell = v => '"' + String(v).replace(/"/g, '""') + '"';
  const csv = [[t('thDate'), t('thExchange'), t('thType'), t('thAmount')], ...rows.map(r => [r[0], r[1], t(r[2]), r[3]])].map(r => r.map(cell).join(',')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
  a.download = 'tridex-history.csv'; a.click(); URL.revokeObjectURL(a.href);
});
$('#fSearch').addEventListener('input', () => renderHistory());

function renderAll() {
  renderUser(); renderOverview(); renderAccounts(); renderWithdraw(); renderHistory(); renderReferrals(); renderSettings(); renderRewards(); renderSupport(); renderBell(); paintIcons();
}

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $('#langToggle').textContent = lang === 'ar' ? 'EN' : 'ع';
  renderAll();
  showPage();
}

// Pages via the URL hash
const PAGES = ['overview', 'accounts', 'withdraw', 'history', 'rewards', 'referrals', 'support', 'settings'];
function showPage() {
  const page = PAGES.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'overview';
  $$('.page').forEach(p => p.classList.toggle('active', p.dataset.page === page));
  $$('.app-nav a').forEach(a => a.classList.toggle('active', a.dataset.page === page));
  const key = 'p' + page[0].toUpperCase() + page.slice(1);
  $('#pageTitle').textContent = t(key);
  document.title = t(key) + ' | ' + t('brand');
  $('#side').classList.remove('open');
  scrollTo({ top: 0 });
}
addEventListener('hashchange', showPage);

// Theme
const sun = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const moon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';
let theme = store.raw('tdx-theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
function applyTheme() { document.documentElement.dataset.theme = theme; $('#themeToggle').innerHTML = theme === 'dark' ? sun : moon; }
$('#themeToggle').addEventListener('click', () => { theme = theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('tdx-theme', theme); } catch { } applyTheme(); });
applyTheme();

$('#langToggle').addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('tdx-lang', lang); } catch { } applyLang(); });
$('#sideToggle').addEventListener('click', () => $('#side').classList.toggle('open'));

// Actions
$('#linkForm').addEventListener('submit', e => {
  e.preventDefault();
  const ex = $('#linkExchange').value, uid = $('#linkUid').value.trim();
  if (data.linked.some(l => l.ex === ex && l.uid === uid)) return toast(t('tDup'));
  data.linked.push({ ex, uid, ok: false });
  save(); e.target.reset(); renderAccounts(); renderOverview(); renderRewards();
  addNote('nLinked', { x: ex });
  toast(t('tLinked'));
});

$('#linkedList').addEventListener('click', e => {
  const b = e.target.closest('[data-remove]');
  if (!b) return;
  data.linked.splice(Number(b.dataset.remove), 1);
  save(); renderAccounts(); renderOverview();
  toast(t('tRemoved'));
});

$('#withdrawForm').addEventListener('submit', e => {
  e.preventDefault();
  const amount = Math.round(Number($('#wAmount').value) * 100) / 100;
  if (amount > totals().avail) return toast(t('tTooMuch'));
  data.withdrawals.push({ amount, coin: $('#wCoin').value, net: $('#wNet').value, addr: $('#wAddr').value.trim(), date: today(), status: 'processing' });
  save(); e.target.reset(); renderWithdraw(); renderOverview(); renderRewards();
  addNote('nWd', { x: money(amount) });
  toast(t('tWd'));
});

$('#fType').addEventListener('change', renderHistory);
$('#fEx').addEventListener('change', renderHistory);

$('#copyRef').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('#refLink').textContent); toast(t('tCopied')); } catch { toast(t('tCopyFail')); }
});

$('#profileForm').addEventListener('submit', e => {
  e.preventDefault();
  user = { ...user, name: $('#sName').value.trim(), email: $('#sEmail').value.trim(), country: Number($('#sCountry').value) };
  store.set('tdx-user', user);
  renderUser(); renderOverview(); renderReferrals();
  toast(t('tSaved'));
});

$('#s2fa').addEventListener('change', e => { data.twoFa = e.target.checked; save(); if (data.twoFa) toast(t('t2fa')); });

$('#resetDemo').addEventListener('click', () => {
  if (!confirm(t('confirmReset'))) return;
  data = seed(); save(); renderAll();
  toast(t('tReset'));
});

$('#logout').addEventListener('click', () => {
  try { localStorage.removeItem('tdx-user'); } catch { }
  location.href = 'index.html';
});

applyLang();
