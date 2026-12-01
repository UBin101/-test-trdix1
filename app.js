'use strict';

// TRIDEX demo landing page. Content follows the real TRIDEX site; colors are the demo's own.
// Everything here runs in the browser only. No data leaves the page.

const T = {
  ar: {
    navExchanges: 'المنصات', navActivities: 'الأنشطة', navCalc: 'حاسبة الرسوم', navFeatures: 'الميزات', navHow: 'طريقة العمل', navPatterns: 'نماذج الشموع', navFaq: 'الأسئلة الشائعة',
    signIn: 'تسجيل الدخول', signUp: 'إنشاء حساب',
    heroPill: 'استرداد العمولة · المكافآت · الأحداث', heroTitle1: 'خطوتك الجاية', heroTitle2: 'كل حاجة في مكان واحد',
    heroLead: 'اكتشف حملات المنصات، وتابع حساباتك المربوطة، وشوف استرداد العمولة المستحق ليك بوضوح أكتر.',
    heroStart: 'ابدأ', heroHow: 'شوف طريقة العمل',
    statLive: 'منصات بعروض مؤكدة', statTop: 'أعلى نسبة استرداد', statReview: 'أقصى مدة مراجعة',
    wsEyebrow: 'مساحة عملك', wsTitle: 'رؤية أوضح.', wsSub: 'من الربط للاكتشاف.',
    wsT1: 'الحسابات المربوطة', wsD1: 'أرقام حساباتك في المنصات، مع بعض.', wsT2: 'نشاط الحساب', wsD2: 'تابع اللي يهمك.',
    wsT3: 'أحداث المنصات', wsD3: 'اكتشف فرصتك الجاية.', wsT4: 'تقدير الرسوم.', wsD4: 'قبل صفقتك الجاية.',
    exEyebrow: 'شركاؤنا', exTitle: 'منصات شركائنا', exSub: 'المنصات الشريكة بتدفع لنا عمولة، وإحنا بنشاركها معاك كاسترداد من رسوم التداول المؤهلة.',
    featuredTag: 'شريك مميز · عرض لفترة محدودة', tradeWith: 'تداول مع', get55: 'واسترد 55% من رسومك.', featuredNote: 'استرداد من رسوم التداول المؤهلة. بتطبق شروط الحساب.', createBybit: 'افتح حساب Bybit',
    searchEx: 'دوّر على منصة', sortFeatured: 'المميز أولًا', sortRate: 'أعلى استرداد', sortAz: 'أبجدي', exCountTxt: '{n} منصات',
    colExchange: 'المنصة', colCashback: 'إجمالي الاسترداد', colDetails: 'التفاصيل', colCode: 'كود الإحالة',
    partner: 'شريك', featured: 'شريك مميز', ofFees: 'من رسوم التداول المؤهلة', tbc: 'النسبة لسه بتتأكد', soon: 'قريبًا', getRate: 'استرد {r}%', copyCode: 'انسخ الكود',
    detailsLive: 'النسبة المعروضة على رسوم التداول المؤهلة. الاسترداد المباشر من المنصة ونصيب الموقع بيعتمدوا على الاتفاق المؤكد لحسابك.', detailsSoon: 'تفاصيل الاسترداد والتسجيل في انتظار التأكيد.',
    exFoot: 'نسب الاسترداد على الرسوم المؤهلة، وبتخضع لشروط المنصة والحساب. الأماكن المميزة عليها علامة واضحة.',
    actEyebrow: 'الأنشطة', actTitle: 'حملات ومسابقات المنصات', actSub: 'مكافآت ومسابقات تداول من المنصات، بمواعيدها وجوايزها. راجع الشروط الرسمية قبل ما تشترك.',
    actAll: 'الكل', actLive: 'شغالة', actEnded: 'خلصت', pool: 'إجمالي الجوايز', participants: 'مشارك', liveNow: 'شغالة', ended: 'خلصت', endsIn: 'باقي', viewOn: 'افتح على {x}',
    calcEyebrow: 'حاسبة الرسوم', calcTitle1: 'اعرف الرسوم.', calcTitle2: 'وشوف التقدير.', calcSub: 'قارن رسوم التداول والاسترداد المتوقع قبل صفقتك الجاية.',
    calcExchange: 'المنصة', calcMarket: 'السوق', calcExec: 'تنفيذ الأمر', spot: 'فوري', futures: 'عقود USDT-M', maker: 'ليمت · صانع', taker: 'ماركت · آخذ', mix: 'مختلط · 50% / 50%',
    calcVolume: 'حجم التداول المنفذ (USDT)', resFees: 'رسوم التداول', resBack: 'الاسترداد المتوقع · {r}%', resNet: 'صافي الرسوم', officialFees: 'جدول الرسوم الرسمي',
    calcNote: 'أسعار المستوى العادي المعلنة. التقدير مش مكافأة مضمونة ولا رصيد مكتسب. الليمت بيفترض تنفيذ كصانع، ورسوم التمويل والسحب مش محسوبة.',
    featEyebrow: 'مصمّم لخطوتك الجاية', featTitle: 'بحث أقل. وضوح أكتر.', featSub: 'الأساسيات، كلها في مكان واحد.',
    f1T: 'الحسابات المربوطة', f1D: 'اربط رقم حسابك في منصة مدعومة، وتابع حسابك من مساحة عمل واحدة.',
    f2T: 'أحداث المنصات', f2D: 'اكتشف حملات مختارة، بتفاصيل المكافآت ومواعيد الأحداث.',
    f3T: 'نظرة أوضح', f3D: 'تابع الاسترداد المستحق ونشاط الحساب وطلبات السحب.',
    f4T: 'اعرف رسومك', f4D: 'قدّر رسوم التداول والاسترداد بحاسبة الرسوم.',
    howEyebrow: 'بداية بسيطة', howTitle: 'ثلاث خطوات. ومساحة عمل ليك.',
    step1T: 'أنشئ حسابك', step1D: 'سجّل، وأكّد إيميلك، واعتبر المكان مكانك.',
    step2T: 'اربط منصتك', step2D: 'ابعت رقم حسابك في المنصة المدعومة عشان نتحقق منه.',
    step3T: 'اكتشف وتابع', step3D: 'اكتشف الأحداث، وتابع نشاط حسابك المؤهل.',
    patEyebrow: 'أدوات تعليمية من TRIDEX', patTitle: 'نماذج الشموع والرسوم البيانية', patSub: 'اتعرّف على شكل كل نموذج، وافهم سياقه، وقارن بين النماذج.', patSearch: 'دوّر على نموذج',
    catAll: 'الكل', catBull: 'انعكاس صاعد', catBear: 'انعكاس هابط', catCont: 'استمرار', catInd: 'تردد',
    identify: 'إزاي تتعرف عليه', consider: 'تاخد بالك من إيه', patNote: 'رسم توضيحي، مش أسعار حقيقية. مفيش إطار زمني ولا عائد مقصود.',
    faqEyebrow: 'معلومات تهمك', faqTitle: 'إجابات قليلة. وبداية أوضح.',
    ctaEyebrow: 'مساحة عملك مستنياك', ctaTitle: 'اعمل خطوتك الجاية مع TRIDEX.', ctaSub: 'مكافآت وأحداث وأدوات. مكان أوضح تبدأ منه.',
    createAccount: 'إنشاء حساب', haveAccount: 'عندك حساب؟ سجّل دخول', support: 'خدمة العملاء', contact: 'تواصل معنا',
    name: 'الاسم', email: 'البريد الإلكتروني', password: 'كلمة السر',
    authHint: 'نسخة تجريبية: الاسم والإيميل بيتحفظوا في متصفحك بس، وكلمة السر مش بتتحفظ.',
    signupTitle: 'إنشاء حساب جديد', signinTitle: 'تسجيل الدخول', createBtn: 'إنشاء الحساب', loginBtn: 'دخول', toSignin: 'عندك حساب؟ سجّل دخول', toSignup: 'معندكش حساب؟ أنشئ واحد',
    mCrypto: 'الكريبتو', mCryptoD: 'كل منصات استرداد العمولة', mVip: 'برنامج VIP', mVipD: 'مزايا لكبار المتداولين', vipTitle: 'مستويات VIP', vipNote: 'نسبة إضافية فوق استرداد المنصة حسب حجم تداولك الشهري.', vipJoin: 'اعرف مستواك', tiers: ['برونزي', 'فضي', 'ذهبي', 'بلاتيني'], mActsD: 'حملات ومسابقات المنصات', mTools: 'الأدوات', mToolsD: 'الحاسبة ونماذج الشموع', mPromo: 'العروض', mPromoD: 'عروض مميزة من الشركاء',
    allEx: 'كل منصات استرداد الكريبتو', allActs: 'كل الأنشطة', searchAll: 'دوّر على منصة أو نشاط أو أداة', noResults: 'مفيش نتايج', grpEx: 'المنصات', grpAct: 'الأنشطة', grpTool: 'الأدوات', grpPat: 'نماذج الشموع',
    myDash: 'لوحتي', tCopied: 'اتنسخ الكود', tCopyFail: 'انسخ الكود بإيدك', days: 'يوم', hours: 'ساعة', minutes: 'دقيقة', seconds: 'ثانية'
  },
  en: {
    navExchanges: 'Exchanges', navActivities: 'Activities', navCalc: 'Fee calculator', navFeatures: 'Features', navHow: 'How it works', navPatterns: 'Candlestick patterns', navFaq: 'FAQ',
    signIn: 'Log in', signUp: 'Sign up',
    heroPill: 'Cashback · Rewards · Events', heroTitle1: 'Your next move', heroTitle2: 'All in one place',
    heroLead: 'Discover exchange campaigns, follow your linked accounts and keep a clearer view of your eligible cashback.',
    heroStart: 'Get started', heroHow: 'See how it works',
    statLive: 'Exchanges with confirmed offers', statTop: 'Top cashback rate', statReview: 'Maximum review time',
    wsEyebrow: 'Your workspace', wsTitle: 'A clearer view.', wsSub: 'From connection to discovery.',
    wsT1: 'Connected accounts', wsD1: 'Your exchange UIDs, together.', wsT2: 'Account activity', wsD2: 'Keep track of what matters.',
    wsT3: 'Exchange events', wsD3: 'Explore your next opportunity.', wsT4: 'Fee estimates.', wsD4: 'Before your next trade.',
    exEyebrow: 'Partners', exTitle: 'Our exchange partners', exSub: 'Our partner exchanges pay us a commission. We share it with you as cashback on eligible trading fees.',
    featuredTag: 'Featured partner · Limited-time offer', tradeWith: 'Trade with', get55: 'Get 55% cashback.', featuredNote: 'Cashback on eligible trading fees. Account conditions apply.', createBybit: 'Create Bybit account',
    searchEx: 'Search exchanges', sortFeatured: 'Featured first', sortRate: 'Highest cashback', sortAz: 'A–Z', exCountTxt: '{n} exchanges',
    colExchange: 'Exchange', colCashback: 'Total cashback', colDetails: 'Cashback details', colCode: 'Referral code',
    partner: 'Exchange partner', featured: 'Featured partner', ofFees: 'Of eligible trading fees', tbc: 'Rate to be confirmed', soon: 'Coming soon', getRate: 'Get {r}% cashback', copyCode: 'Copy code',
    detailsLive: 'The displayed percentage applies to eligible trading fees. Your account’s direct exchange rebate and site share depend on the verified agreement.', detailsSoon: 'Cashback and enrollment details are awaiting confirmation.',
    exFoot: 'Cashback rates apply to eligible fees and remain subject to exchange and account conditions. Featured placements are clearly labelled.',
    actEyebrow: 'Activities', actTitle: 'Exchange campaigns and competitions', actSub: 'Rewards and trading competitions from exchanges, with dates and prize pools. Review the official terms before joining.',
    actAll: 'All', actLive: 'Live', actEnded: 'Ended', pool: 'Prize pool', participants: 'participants', liveNow: 'Live', ended: 'Ended', endsIn: 'Ends in', viewOn: 'View on {x}',
    calcEyebrow: 'Fee calculator', calcTitle1: 'Know the fees.', calcTitle2: 'See the estimate.', calcSub: 'Compare trading fees and estimated cashback before your next trade.',
    calcExchange: 'Exchange', calcMarket: 'Market', calcExec: 'Order execution', spot: 'Spot', futures: 'USDT-M Futures', maker: 'Limit · Maker', taker: 'Market · Taker', mix: 'Mix · 50% / 50%',
    calcVolume: 'Executed trading volume (USDT)', resFees: 'Trading fees', resBack: 'Estimated cashback · {r}%', resNet: 'Net trading fees', officialFees: 'Official fee schedule',
    calcNote: 'Public regular-tier rates. Estimates are not guaranteed rewards or an earned balance. Limit assumes a Maker fill; funding and withdrawal fees are excluded.',
    featEyebrow: 'Built around your next step', featTitle: 'Less searching. More clarity.', featSub: 'The essentials, brought together in one place.',
    f1T: 'Connected accounts', f1D: 'Link a supported exchange UID and follow your account in one workspace.',
    f2T: 'Exchange events', f2D: 'Discover selected campaigns, reward details and event dates.',
    f3T: 'A clearer overview', f3D: 'Track eligible cashback, account activity and withdrawal requests.',
    f4T: 'Know your fees', f4D: 'Estimate trading fees and cashback with the fee calculator.',
    howEyebrow: 'A simple start', howTitle: 'Three steps. Your own workspace.',
    step1T: 'Create your account', step1D: 'Sign up, verify your email and make yourself at home.',
    step2T: 'Connect your exchange', step2D: 'Submit your supported exchange UID for verification.',
    step3T: 'Explore and track', step3D: 'Discover events and follow your eligible account activity.',
    patEyebrow: 'TRIDEX learning tools', patTitle: 'Candlestick & chart patterns', patSub: 'Explore pattern shapes, understand their context and compare the differences.', patSearch: 'Search patterns',
    catAll: 'All patterns', catBull: 'Bullish reversal', catBear: 'Bearish reversal', catCont: 'Continuation', catInd: 'Indecision',
    identify: 'How to identify it', consider: 'What to consider', patNote: 'Schematic illustration, not live prices. No time frame or return is implied.',
    faqEyebrow: 'Good to know', faqTitle: 'A few answers. A clearer start.',
    ctaEyebrow: 'Your workspace is waiting', ctaTitle: 'Make your next move with TRIDEX.', ctaSub: 'Rewards, events and tools. A clearer place to begin.',
    createAccount: 'Create account', haveAccount: 'Already have an account? Log in', support: 'Customer support', contact: 'Contact',
    name: 'Name', email: 'Email', password: 'Password',
    authHint: 'Demo: your name and email stay in this browser only. The password is not saved.',
    signupTitle: 'Create an account', signinTitle: 'Log in', createBtn: 'Create account', loginBtn: 'Log in', toSignin: 'Already have an account? Log in', toSignup: 'No account? Create one',
    mCrypto: 'Crypto', mCryptoD: 'All crypto cashback exchanges', mVip: 'VIP Program', mVipD: 'Perks for high-volume traders', vipTitle: 'VIP levels', vipNote: 'Extra cashback on top of the exchange rate, based on your monthly volume.', vipJoin: 'See your level', tiers: ['Bronze', 'Silver', 'Gold', 'Platinum'], mActsD: 'Exchange campaigns and contests', mTools: 'Tools', mToolsD: 'Fee calculator and patterns', mPromo: 'Promotions', mPromoD: 'Featured partner offers',
    allEx: 'All crypto cashback exchanges', allActs: 'All activities', searchAll: 'Search exchanges, activities or tools', noResults: 'No results', grpEx: 'Exchanges', grpAct: 'Activities', grpTool: 'Tools', grpPat: 'Candlestick patterns',
    myDash: 'My dashboard', tCopied: 'Code copied', tCopyFail: 'Please copy the code manually', days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds'
  }
};

// Exchange offers as shown on the real TRIDEX exchanges page.
const EXCHANGES = [
  { name: 'Bybit', rate: 55, code: 'AZZAM', featured: true, url: 'https://www.bybit.com/' },
  { name: 'OKX', rate: 50, code: '27118391', url: 'https://www.okx.com/' },
  { name: 'Gate.io', rate: 50, code: 'AZZAM', url: 'https://www.gate.com/' },
  { name: 'Binance', rate: null },
  { name: 'Bitget', rate: null },
  { name: 'MEXC', rate: null }
];

// Public regular-tier fees in percent, [maker, taker], copied from the TRIDEX calculator.
const FEES = {
  OKX: { spot: [0.08, 0.1], futures: [0.02, 0.05], rate: 50, src: 'https://www.okx.com/fees' },
  Binance: { spot: [0.1, 0.1], futures: [0.02, 0.05], rate: 0, src: 'https://www.binance.com/en/fee/trading' },
  Bitget: { spot: [0.1, 0.1], futures: [0.02, 0.06], rate: 0, src: 'https://www.bitget.com/fee' },
  Bybit: { spot: [0.1, 0.1], futures: [0.02, 0.055], rate: 55, src: 'https://www.bybit.com/en/help-center/article/Trading-Fee-Structure' }
};

// Exchange competitions, modelled on the real TRIDEX activities feed.
const now = Date.now(), DAY = 864e5;
const ACTIVITIES = [
  { ex: 'OKX', title: 'ANTHROPIC-USDT-SWAP', pool: 200000, cur: 'USDT', people: 14382, start: now - 2 * DAY, end: now + 5 * DAY },
  { ex: 'OKX', title: 'CT-USDT-SWAP · SOXL-USDT-SWAP', pool: 500000, cur: 'CT', people: 10128, start: now - DAY, end: now + 9 * DAY },
  { ex: 'Bybit', title: 'BTC-USDT Futures Challenge', pool: 100000, cur: 'USDT', people: 6420, start: now - 3 * DAY, end: now + 2 * DAY },
  { ex: 'OKX', title: 'ANTHROPIC · SOXL · CT SWAP', pool: 1670000, cur: 'CT', people: 3767, start: now - 30 * DAY, end: now - 24 * DAY },
  { ex: 'OKX', title: 'ANTHROPIC-USDT-SWAP · XDP-USDT-SWAP', pool: 15000000, cur: 'XDP', people: 6777, start: now - 37 * DAY, end: now - 31 * DAY }
];

// Candlestick patterns. Each candle is [open, high, low, close] on a 0–100 scale.
const PATTERNS = [
  { cat: 'bull', c: [[70, 72, 40, 45], [45, 47, 20, 25], [30, 33, 5, 31]], en: ['Hammer', 'A short body near the high and a lower wick at least twice the body, following a decline.', 'Rejection of lower prices can suggest fading selling pressure. Look for a stronger close near support.'], ar: ['المطرقة', 'جسم قصير قريب من القمة، وذيل سفلي طوله ضعف الجسم على الأقل، بعد هبوط.', 'رفض الأسعار المنخفضة ممكن يدل على ضعف البيع. استنى إغلاق أقوى قريب من الدعم.'] },
  { cat: 'bull', c: [[70, 72, 45, 48], [48, 50, 25, 28], [26, 55, 24, 29]], en: ['Inverted Hammer', 'A small body near the low with a long upper wick after a decline.', 'An upward probe is not a confirmed reversal; later buying must hold above the pattern.'], ar: ['المطرقة المقلوبة', 'جسم صغير قريب من القاع، وذيل علوي طويل بعد هبوط.', 'المحاولة للصعود مش انعكاس مؤكد. لازم الشراء بعدها يثبت فوق النموذج.'] },
  { cat: 'bull', c: [[65, 68, 45, 50], [50, 52, 30, 35], [32, 62, 30, 58]], en: ['Bullish Engulfing', 'A down candle is followed by an up candle whose body surrounds the previous body.', 'The body comparison shows a change in control. Prior trend and the next close matter.'], ar: ['الابتلاع الصاعد', 'شمعة هابطة بعدها شمعة صاعدة جسمها بيغطي جسم اللي قبلها.', 'ده بيوضح إن السيطرة اتغيرت. الاتجاه اللي قبله والإغلاق اللي بعده مهمين.'] },
  { cat: 'bull', c: [[70, 72, 40, 42], [40, 42, 30, 32], [28, 30, 24, 27], [30, 55, 29, 52]], en: ['Morning Star', 'A long down candle, a small star, then a strong up candle closing into the first body.', 'Three-candle confirmation is stronger than a single candle, especially near support.'], ar: ['نجمة الصباح', 'شمعة هابطة طويلة، بعدها نجمة صغيرة، وبعدها شمعة صاعدة قوية بتقفل جوه جسم الأولى.', 'التأكيد بثلاث شموع أقوى من شمعة واحدة، خصوصًا قريب من الدعم.'] },
  { cat: 'bear', c: [[30, 55, 28, 52], [52, 75, 50, 72], [72, 95, 68, 70]], en: ['Shooting Star', 'A small body near the low with a long upper wick after a rise.', 'Rejection of higher prices may signal fading buying pressure. Watch the next close.'], ar: ['الشهاب', 'جسم صغير قريب من القاع، وذيل علوي طويل بعد صعود.', 'رفض الأسعار العالية ممكن يدل على ضعف الشراء. راقب الإغلاق اللي بعده.'] },
  { cat: 'bear', c: [[35, 52, 33, 50], [50, 68, 48, 65], [68, 70, 40, 42]], en: ['Bearish Engulfing', 'An up candle is followed by a down candle whose body surrounds the previous body.', 'Sellers took control of the session. Resistance nearby adds weight.'], ar: ['الابتلاع الهابط', 'شمعة صاعدة بعدها شمعة هابطة جسمها بيغطي جسم اللي قبلها.', 'البائعين سيطروا على الجلسة. وجود مقاومة قريبة بيقوّي الإشارة.'] },
  { cat: 'bear', c: [[30, 60, 28, 58], [60, 75, 58, 72], [74, 78, 70, 73], [70, 72, 42, 45]], en: ['Evening Star', 'A long up candle, a small star, then a strong down candle closing into the first body.', 'The mirror of the morning star. Confirmation matters more than the shape alone.'], ar: ['نجمة المساء', 'شمعة صاعدة طويلة، بعدها نجمة صغيرة، وبعدها شمعة هابطة قوية بتقفل جوه جسم الأولى.', 'عكس نجمة الصباح. التأكيد أهم من الشكل لوحده.'] },
  { cat: 'bear', c: [[30, 50, 28, 48], [48, 62, 46, 60], [60, 85, 58, 61]], en: ['Hanging Man', 'Looks like a hammer but appears after a rise, with a long lower wick.', 'Shows sellers tested lower prices. Needs a weaker next close to confirm.'], ar: ['الرجل المشنوق', 'شكله زي المطرقة لكنه بييجي بعد صعود، وليه ذيل سفلي طويل.', 'بيوضح إن البائعين جرّبوا أسعار أقل. محتاج إغلاق أضعف بعده عشان يتأكد.'] },
  { cat: 'cont', c: [[20, 45, 18, 42], [42, 62, 40, 60], [60, 80, 58, 78]], en: ['Three White Soldiers', 'Three consecutive up candles, each opening inside the prior body and closing higher.', 'Steady buying pressure. Very long candles can also mean the move is stretched.'], ar: ['الجنود البيض الثلاثة', 'ثلاث شموع صاعدة ورا بعض، كل واحدة بتفتح جوه جسم اللي قبلها وبتقفل أعلى.', 'ضغط شراء ثابت. الشموع الطويلة قوي ممكن تعني إن الحركة زادت عن اللزوم.'] },
  { cat: 'cont', c: [[80, 82, 58, 60], [60, 62, 40, 42], [42, 44, 20, 22]], en: ['Three Black Crows', 'Three consecutive down candles, each closing lower.', 'Steady selling pressure. Watch for exhaustion near strong support.'], ar: ['الغربان السود الثلاثة', 'ثلاث شموع هابطة ورا بعض، كل واحدة بتقفل أقل.', 'ضغط بيع ثابت. خلي بالك من التعب قريب من دعم قوي.'] },
  { cat: 'ind', c: [[40, 55, 38, 52], [52, 70, 35, 52.5], [50, 58, 44, 48]], en: ['Doji', 'Open and close are almost equal, with wicks on both sides.', 'Balance between buyers and sellers. Context decides whether it matters.'], ar: ['الدوجي', 'الفتح والإغلاق تقريبًا واحد، وليها ذيول من الناحيتين.', 'توازن بين المشترين والبائعين. السياق هو اللي بيحدد أهميتها.'] },
  { cat: 'ind', c: [[40, 55, 38, 52], [50, 68, 32, 54], [54, 60, 46, 50]], en: ['Spinning Top', 'A small body in the middle with upper and lower wicks of similar length.', 'Indecision. Often a pause before the next directional move.'], ar: ['البلبل', 'جسم صغير في النص، وذيول فوق وتحت طولهم قريب من بعض.', 'تردد. غالبًا وقفة قبل الحركة الجاية.'] }
];

const FAQ = {
  ar: [
    ['ما هي TRIDEX؟', 'TRIDEX بتساعدك تسترد جزء من رسوم تداولك، وتكتشف عروض المنصات وأنشطتها، وتتابع حساباتك ومكافآتك من مكان واحد. بنشتغل مع شركائنا عشان نجيب مزايا أفضل لمستخدمينا، وبنجمع لك التفاصيل عشان المقارنة والاختيار يبقوا أسهل.'],
    ['إزاي بيشتغل استرداد الرسوم؟', 'المنصات الشريكة بتدينا عمولة عن التداول المؤهل، وبنشاركك فيها حسب عرض كل منصة. سجّل من رابط الشراكة، واربط رقم حسابك «UID» على TRIDEX، وبعد التحقق تقدر تتابع عمولاتك.'],
    ['هل ربط UID بيدّي TRIDEX صلاحية على فلوسي؟', 'لا. UID هو رقم تعريف حسابك في المنصة، ومش كلمة سر ولا مفتاح تداول. ربطه لوحده مش بيدّينا صلاحية نتداول أو نسحب فلوسك.'],
    ['أقدر أربط حساب موجود عندي بالفعل؟', 'الشروط بتختلف حسب المنصة وحالة حسابك. ابعت UID للتحقق، وهنقولك إذا كان ينفع يتربط ويستفيد من العرض.'],
    ['هل نسبة الاسترداد واحدة في كل المنصات؟', 'لا. كل منصة ليها عرض وشروط أهلية مختلفة. راجع النسبة المعلنة والتفاصيل في قسم المنصات قبل التسجيل.'],
    ['ألاقي إيه في صفحة الأنشطة؟', 'حملات ومكافآت ومسابقات من المنصات، بتفاصيل المشاركة والمواعيد والشروط. اختار النشاط المناسب ليك، وراجع شروطه الرسمية قبل ما تشترك.'],
    ['إيه الفرق بين الكوميشن والرصيد المتاح؟', 'الكوميشن هو الاسترداد المستحق عن تداولك المؤهل. بيتحول لرصيد متاح تقدر تطلب سحبه بعد مراجعة من 24 لـ 48 ساعة حسب شروط كل منصة، وبحد أقصى 48 ساعة.'],
    ['إزاي أستلم مستحقاتي؟', 'اختار العملة والشبكة وعنوان الاستلام من صفحة السحب، وراجع المبلغ والرسوم، وبعدين ابعت الطلب. تقدر تتابع حالته من حسابك، وهيوصلك إشعار لما يتحدّث.'],
    ['إزاي أتواصل مع الدعم؟', 'افتح تذكرة من قسم خدمة العملاء واكتب تفاصيل سؤالك. تقدر تتابع ردود فريق الدعم جوه نفس التذكرة.']
  ],
  en: [
    ['What is TRIDEX?', 'TRIDEX helps you recover part of your trading fees, discover exchange offers and events, and track your accounts and rewards in one place. We work with our partners to obtain better benefits for our users and make comparison easier.'],
    ['How does fee cashback work?', 'Partner exchanges pay us a commission on eligible trading, and we share it with you according to each exchange offer. Register through the partner link, connect your exchange UID on TRIDEX, and track your cashback after verification.'],
    ['Does linking a UID give access to my funds?', 'No. A UID identifies your exchange account. It is not a password or trading API key. Linking it alone does not authorize TRIDEX to trade or withdraw your funds.'],
    ['Can I link an existing exchange account?', 'Conditions vary by exchange and account status. Submit your UID for verification so we can confirm whether your account can be linked and qualifies for the offer.'],
    ['Is the cashback rate the same on every exchange?', 'No. Each exchange has its own offer and eligibility conditions. Review the displayed rate and details in the Exchanges section before registering.'],
    ['What can I find on the Activities page?', 'Exchange campaigns, rewards and trading competitions, with available participation details, dates and conditions. Choose an activity and review its official terms before joining.'],
    ['What is the difference between commission and available balance?', 'Commission is cashback earned on eligible trading fees. After a review period of 24 to 48 hours, depending on the exchange conditions, it becomes available balance that you can request to withdraw.'],
    ['How do I receive my payments?', 'Choose your currency, network and receiving address on the Withdraw page. Review the amount and fees, then submit your request. Track its status in your account and get notified when it changes.'],
    ['How can I contact support?', 'Open a ticket in Customer support and describe your question. You can follow the support team replies within the same ticket.']
  ]
};

// ---------- helpers ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (n, d = 2) => Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const store = {
  get: k => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage blocked */ } }
};
let lang = store.get('tdx-lang') === 'en' ? 'en' : 'ar';
const t = k => T[lang][k] ?? k;
const tf = (k, v) => t(k).replace(/\{(\w+)\}/g, (_, n) => v[n] ?? '');

const ICONS = {
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M9 8h4.5a2 2 0 0 1 0 4H9h5a2 2 0 0 1 0 4H9M9 8v8M11 6v2M11 16v2"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9Z"/>',
  diamond: '<path d="M6 3h12l4 6-10 12L2 9Z"/><path d="M2 9h20M12 21 8 9l4-6 4 6-4 12"/>',
  candle: '<path d="M7 3v4M7 15v6M17 3v6M17 17v4"/><rect x="5" y="7" width="4" height="8" rx="1"/><rect x="15" y="9" width="4" height="8" rx="1"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  ext: '<path d="M7 17 17 7M8 7h9v9"/>',
  rings: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>',
  link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  gift: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8S10 3 7.5 4 9 8 12 8Zm0 0s2-5 4.5-4S15 8 12 8Z"/>',
  calc: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h8"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>'
};
const icon = n => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const paintIcons = (root = document) => $$('[data-icon]', root).forEach(el => { el.innerHTML = icon(el.dataset.icon); });

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove('show'), 2600);
}

// ---------- exchanges ----------
function renderExchanges() {
  const q = ($('#exSearch').value || '').trim().toLowerCase();
  const sort = $('#exSort').value;
  let list = EXCHANGES.filter(e => e.name.toLowerCase().includes(q));
  if (sort === 'rate') list = list.slice().sort((a, b) => (b.rate || 0) - (a.rate || 0));
  if (sort === 'az') list = list.slice().sort((a, b) => a.name.localeCompare(b.name));
  if (sort === 'featured') list = list.slice().sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (b.rate ? 1 : 0) - (a.rate ? 1 : 0));
  $('#exCount').textContent = tf('exCountTxt', { n: list.length });
  $('#exList').innerHTML = list.map(e => {
    const live = e.rate !== null;
    return `<details class="ex-item ${live ? '' : 'muted'}">
      <summary class="ex-row">
        <span class="ex-name"><span class="ex-logo-svg">${EX_LOGOS[e.name]||e.name[0]}</span><span><b>${e.name}</b><small class="hint">${t(e.featured ? 'featured' : 'partner')}</small></span></span>
        <span class="ex-rate-cell">${live ? `<b class="num">${e.rate}%</b><small class="hint">${t('ofFees')}</small>` : `<b>—</b><small class="hint">${t('tbc')}</small>`}</span>
        <span class="hint ex-detail-short">${t(live ? 'detailsLive' : 'detailsSoon').split('.')[0]}.</span>
        <span>${live ? `<button type="button" class="code-btn num" data-code="${e.code}">${e.code} <span data-icon="copy"></span></button>` : '<span class="hint">—</span>'}</span>
        <span>${live ? `<a class="btn btn-primary btn-sm" href="${e.url}" target="_blank" rel="noopener noreferrer">${tf('getRate', { r: e.rate })} ↗</a>` : `<span class="btn btn-ghost btn-sm disabled">${t('soon')}</span>`}</span>
      </summary>
      <p class="ex-more hint">${t(live ? 'detailsLive' : 'detailsSoon')}</p>
    </details>`;
  }).join('');
  paintIcons($('#exList'));
}
$('#exSearch').addEventListener('input', renderExchanges);
$('#exSort').addEventListener('change', renderExchanges);
$('#exList').addEventListener('click', async e => {
  const b = e.target.closest('[data-code]');
  if (!b) return;
  e.preventDefault();
  try { await navigator.clipboard.writeText(b.dataset.code); toast(t('tCopied')); } catch { toast(t('tCopyFail')); }
});

// Featured offer countdown (demo: ends 4 days after the page first opened in this browser)
const featuredEnd = Number(store.get('tdx-featured-end')) || (() => { const v = Date.now() + 4 * DAY; store.set('tdx-featured-end', String(v)); return v; })();
function renderCountdown() {
  const s = Math.max(0, Math.floor((featuredEnd - Date.now()) / 1000));
  const parts = [[Math.floor(s / 86400), 'days'], [Math.floor(s % 86400 / 3600), 'hours'], [Math.floor(s % 3600 / 60), 'minutes'], [s % 60, 'seconds']];
  $('#featuredCd').innerHTML = parts.map(([v, k]) => `<div><b class="num">${String(v).padStart(2, '0')}</b><small>${t(k)}</small></div>`).join('');
}
setInterval(renderCountdown, 1000);

// ---------- activities ----------
let actFilter = 'all';
function renderActivities() {
  const list = ACTIVITIES.filter(a => actFilter === 'all' || (actFilter === 'live' ? a.end > Date.now() : a.end <= Date.now()));
  $('#actGrid').innerHTML = list.map(a => {
    const live = a.end > Date.now();
    const left = Math.max(0, Math.ceil((a.end - Date.now()) / DAY));
    const pct = Math.min(100, Math.max(0, (Date.now() - a.start) / (a.end - a.start) * 100));
    return `<article class="camp card ${live ? '' : 'ended'}">
      <div class="camp-head"><span class="camp-ex">${a.ex}</span><span class="status ${live ? 'ok' : 'closed'}">${t(live ? 'liveNow' : 'ended')}</span></div>
      <b class="camp-title num">${esc(a.title)}</b>
      <div><small class="hint">${t('pool')}</small><div class="camp-prize num">${num(a.pool, 0)} ${a.cur}</div></div>
      <div class="progress"><i style="width:${pct}%"></i></div>
      <div class="camp-foot"><span><span class="num">${num(a.people, 0)}</span> ${t('participants')}</span>${live ? `<span class="countdown">${t('endsIn')} <span class="num">${left}</span> ${t('days')}</span>` : ''}</div>
    </article>`;
  }).join('');
  $$('#actTabs button').forEach(b => b.classList.toggle('on', b.dataset.st === actFilter));
}
$('#actTabs').addEventListener('click', e => { const b = e.target.closest('[data-st]'); if (b) { actFilter = b.dataset.st; renderActivities(); } });

// ---------- fee calculator ----------
function calc() {
  const ex = $('#cEx').value || 'OKX', f = FEES[ex];
  const [maker, taker] = f[$('#cMarket').value];
  const exec = $('#cExec').value;
  const pct = exec === 'maker' ? maker : exec === 'taker' ? taker : (maker + taker) / 2;
  const vol = Math.max(0, Number($('#cVol').value) || 0);
  const fee = vol * pct / 100, back = fee * f.rate / 100;
  $('#rFee').textContent = num(fee) + ' USDT';
  $('#rBack').textContent = num(back) + ' USDT';
  $('#rNet').textContent = num(fee - back) + ' USDT';
  $('#rBackLabel').textContent = tf('resBack', { r: f.rate });
  $('#rSource').href = f.src;
}
$('#calcForm').addEventListener('input', calc);
$('#calcForm').addEventListener('submit', e => e.preventDefault());

// ---------- candlestick patterns ----------
let patCat = 'all';
function candleSvg(cs) {
  const w = 220, h = 100, step = w / (cs.length + 1);
  return `<svg viewBox="0 0 ${w} ${h}" class="candles" aria-hidden="true">` + cs.map(([o, hi, lo, c], i) => {
    const x = step * (i + 1), y = v => h - 6 - v / 100 * (h - 12), up = c >= o;
    const top = y(Math.max(o, c)), bh = Math.max(2, Math.abs(y(o) - y(c)));
    return `<line x1="${x}" x2="${x}" y1="${y(hi)}" y2="${y(lo)}" stroke="var(--text)" stroke-opacity=".6" stroke-width="2"/><rect x="${x - 10}" y="${top}" width="20" height="${bh}" rx="2" fill="var(--${up ? 'good' : 'bad'})"/>`;
  }).join('') + '</svg>';
}
function renderPatterns() {
  const cats = [['all', 'catAll'], ['bull', 'catBull'], ['bear', 'catBear'], ['cont', 'catCont'], ['ind', 'catInd']];
  $('#patTabs').innerHTML = cats.map(([k, l]) => `<button type="button" class="${k === patCat ? 'on' : ''}" data-cat="${k}">${t(l)} <span class="num hint">${k === 'all' ? PATTERNS.length : PATTERNS.filter(p => p.cat === k).length}</span></button>`).join('');
  const q = ($('#patSearch').value || '').trim().toLowerCase();
  const list = PATTERNS.filter(p => (patCat === 'all' || p.cat === patCat) && (!q || (p.en[0] + ' ' + p.ar[0]).toLowerCase().includes(q)));
  const catName = { bull: 'catBull', bear: 'catBear', cont: 'catCont', ind: 'catInd' };
  $('#patGrid').innerHTML = list.map(p => `<details class="pat card">
    <summary>${candleSvg(p.c)}<span class="pat-cat cat-${p.cat}">${t(catName[p.cat])}</span><b>${p[lang][0]}</b><small class="hint">${p[lang][1]}</small></summary>
    <div class="pat-more"><b>${t('identify')}</b><p>${p[lang][1]}</p><b>${t('consider')}</b><p>${p[lang][2]}</p></div>
  </details>`).join('');
}
$('#patTabs').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (b) { patCat = b.dataset.cat; renderPatterns(); } });
$('#patSearch').addEventListener('input', renderPatterns);

// ---------- FAQ ----------
function renderFaq() {
  $('#faqList').innerHTML = FAQ[lang].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');
}

// ---------- language and theme ----------
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = lang === 'ar' ? 'TRIDEX | استرداد العمولة والمكافآت والأحداث' : 'TRIDEX | Cashback, rewards and events';
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$('#langDrop [data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  renderMega();
  const keep = $('#cEx').value || 'OKX';
  $('#cEx').innerHTML = Object.keys(FEES).map(k => `<option>${k}</option>`).join('');
  $('#cEx').value = keep;
  renderExchanges(); renderCountdown(); renderActivities(); calc(); renderPatterns(); renderFaq();
  if (!$('#modal').hidden) openModal($('#modal').dataset.kind);
  applyAuthState();
}
const LANG_LIST = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "ar", name: "العربية", flag: "🇸🇦" },
  { code: "ru", name: "Русский", flag: "🇷🇺" },
  { code: "vi", name: "Tiếng Việt", flag: "🇻🇳" },
  { code: "tr", name: "Türkçe", flag: "🇹🇷" },
  { code: "id", name: "Bahasa Indonesia", flag: "🇮🇩" },
  { code: "ko", name: "한국어", flag: "🇰🇷" },
  { code: "th", name: "ไทย", flag: "🇹🇭" },
  { code: "ja", name: "日本語", flag: "🇯🇵" },
  { code: "ms", name: "Bahasa Melayu", flag: "🇲🇾" },
  { code: "pt", name: "Português", flag: "🇵🇹" },
  { code: "uz", name: "O'zbekcha", flag: "🇺🇿" },
  { code: "hi", name: "हिन्दी", flag: "🇮🇳" },
  { code: "ur", name: "اردو", flag: "🇵🇰" },
  { code: "bn", name: "বাংলা", flag: "🇧🇩" },
  { code: "am", name: "አማርኛ", flag: "🇪🇹" }
];
const langMenu = document.querySelector('#langDrop .lang-menu');
function buildLangMenu() {
  langMenu.innerHTML = LANG_LIST.map(l =>
    `<button type="button" data-lang="${l.code}" class="${l.code === lang ? 'on' : ''}"><span class="flag-em">${l.flag}</span>${l.name}</button>`
  ).join('');
}
$('#langBtn').addEventListener('click', e => {
  e.stopPropagation();
  buildLangMenu();
  langMenu.hidden = !langMenu.hidden;
  $('#langBtn').setAttribute('aria-expanded', String(!langMenu.hidden));
});
langMenu.addEventListener('click', e => {
  const b = e.target.closest('[data-lang]'); if (!b) return;
  lang = b.dataset.lang; store.set('tdx-lang', lang); langMenu.hidden = true;
  applyLang(); buildLangMenu();
});

// ---------- Exchanges mega menu ----------
let megaPanel = 'crypto';

// Exchange logos — defined globally so both the table and the dropdown can use them.
const EX_LOGOS = {
  'Bybit': '<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#F7A600"/><path fill="#1A1A1A" d="M18.3 7.9H8.1L5 13.2l3.1 5.4h7L18.3 7.9zM15 16.1H9.6l-2.3-4 2.3-4H15l2.3 4-2.3 4z"/></svg>',
  'OKX': '<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#000"/><g fill="#fff"><rect x="6" y="6" width="6" height="6" rx="1"/><rect x="14" y="6" width="6" height="6" rx="1"/><rect x="10" y="10" width="6" height="6" rx="1"/><rect x="6" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></g></svg>',
  'Binance': '<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#F0B90B"/><path fill="#fff" d="M12 5l1.9 1.9-5.9 5.9L6.1 11 12 5zM5 12l1.9-1.9 1.9 1.9L6.9 13.9 5 12zm7 7-1.9-1.9 5.9-5.9 1.9 1.9L12 19zm7-7-1.9 1.9-1.9-1.9 1.9-1.9L19 12zm-4.1-4.1-2.9 2.9-2.9-2.9 2.9-2.9 2.9 2.9z"/></svg>',
  'Bitget': '<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#00CDD7"/><path fill="#fff" d="M12 4a8 8 0 1 0 0 16A8 8 0 0 0 12 4zm0 2.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm0 2a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm0 2 1.4 2.9-3-1 3-.5-1.4 2.9-.5-2.2L14 15h-4l2.5-2.5-.5 2.2z"/></svg>',
  'Gate.io': '<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#2354E6"/><path fill="#fff" d="M12 4C7.6 4 4 7.6 4 12s3.6 8 8 8h8v-8h-4v4h-4a4 4 0 1 1 0-8h4V4h-4z"/></svg>',
  'MEXC': '<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#1972E2"/><path fill="#fff" d="M5 7h3l4 6 4-6h3L12 17 5 7zm0 10h3V13l-3-4v8zm11 0h3v-8l-3 4v4z"/></svg>'
};

function renderMega() {
  const p = $('#megaPanel');
const tile = name => `<span class="mx-logo mx-ex">${EX_LOGOS[name] || name.slice(0,2).toUpperCase()}</span>`;
  if (megaPanel === 'crypto' || megaPanel === 'promo') {
    const list = megaPanel === 'promo' ? EXCHANGES.filter(e => e.rate) : EXCHANGES;
    p.innerHTML = `<small class="mega-title">${t(megaPanel === 'promo' ? 'mPromo' : 'mCrypto')}</small>
      <div class="mega-grid">${list.map(e => `<a href="#exchanges" class="mega-ex" data-ex="${e.name}">${tile(e.name)}<span class="mx-name">${e.name}${megaPanel === 'promo' ? `<small class="num">${e.rate}%</small>` : ''}</span></a>`).join('')}</div>
      <a href="#exchanges" class="mega-all">${t('allEx')} <span data-icon="arrow"></span></a>`;
  } else if (megaPanel === 'acts') {
    const live = ACTIVITIES.filter(a => a.end > Date.now());
    p.innerHTML = `<small class="mega-title">${t('navActivities')}</small>
      <div class="mega-list">${live.map(a => `<a href="#activities" class="mega-row">${tile(a.ex)}<span><b class="num">${esc(a.title)}</b><small class="hint">${a.ex} · <span class="num">${num(a.pool, 0)} ${a.cur}</span></small></span></a>`).join('')}</div>
      <a href="#activities" class="mega-all">${t('allActs')} <span data-icon="arrow"></span></a>`;
  } else {
    const levels = [[0, 0, '$0'], [1, 5, '$25K'], [2, 10, '$100K'], [3, 15, '$500K']];
    p.innerHTML = `<small class="mega-title">${t('vipTitle')}</small>
      <div class="mega-list">${levels.map(([i, pct, vol]) => `<div class="mega-row vip-row"><span class="vip-badge vip-${i}" data-icon="diamond"></span><span><b>${t('tiers')[i]}</b><small class="hint num">≥ ${vol} / 30d</small></span><em class="num">+${pct}%</em></div>`).join('')}</div>
      <small class="hint">${t('vipNote')}</small>
      <button type="button" class="mega-all" data-open="signup">${t('vipJoin')} <span data-icon="arrow"></span></button>`;
  }
  $$('.mega-cat').forEach(b => b.classList.toggle('on', b.dataset.panel === megaPanel));
  paintIcons(p);
}
const exDrop = $('#exDrop');
$$('.mega-cat').forEach(b => {
  const go = () => { if (megaPanel !== b.dataset.panel) { megaPanel = b.dataset.panel; renderMega(); } };
  b.addEventListener('mouseenter', go); b.addEventListener('focus', go); b.addEventListener('click', go);
});
// Hover opens on desktop; click toggles for touch screens.
exDrop.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover)').matches) exDrop.classList.add('open'); });
exDrop.addEventListener('mouseleave', () => exDrop.classList.remove('open'));
$('.nav-drop-btn').addEventListener('click', e => {
  e.stopPropagation();
  if (matchMedia('(max-width: 900px)').matches) { location.hash = 'exchanges'; $('#nav').classList.remove('open'); return; }
  exDrop.classList.toggle('open');
});
exDrop.addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a) return;
  exDrop.classList.remove('open');
  if (a.dataset.ex) setTimeout(() => { $('#exSearch').value = a.dataset.ex; renderExchanges(); }, 0);
});
const syncDrop = () => $('.nav-drop-btn').setAttribute('aria-expanded', String(exDrop.classList.contains('open')));
new MutationObserver(syncDrop).observe(exDrop, { attributes: true, attributeFilter: ['class'] });

// ---------- Header search ----------
const tsInput = $('#tsInput'), tsResults = $('#tsResults');
function searchIndex() {
  return [
    ...EXCHANGES.map(e => ({ g: 'grpEx', label: e.name, sub: e.rate ? e.rate + '%' : t('soon'), href: '#exchanges', ex: e.name })),
    ...ACTIVITIES.map(a => ({ g: 'grpAct', label: a.title, sub: a.ex, href: '#activities' })),
    { g: 'grpTool', label: t('navCalc'), sub: t('wsD4'), href: '#calculator' },
    { g: 'grpTool', label: t('navFaq'), sub: '', href: '#faq' },
    ...PATTERNS.map(p => ({ g: 'grpPat', label: p[lang][0], sub: '', href: '#patterns', pat: p[lang][0] }))
  ];
}
function renderSearch() {
  const q = tsInput.value.trim().toLowerCase();
  if (!q) { tsResults.hidden = true; return; }
  const hits = searchIndex().filter(r => (r.label + ' ' + r.sub).toLowerCase().includes(q)).slice(0, 8);
  const groups = [...new Set(hits.map(h => h.g))];
  tsResults.innerHTML = hits.length ? groups.map(g => `<small class="mega-title">${t(g)}</small>` + hits.filter(h => h.g === g).map(h =>
    `<a href="${h.href}" class="ts-item" ${h.ex ? `data-ex="${esc(h.ex)}"` : ''} ${h.pat ? `data-pat="${esc(h.pat)}"` : ''}><b class="num">${esc(h.label)}</b><small class="hint">${esc(h.sub)}</small></a>`).join('')).join('')
    : `<p class="hint ts-empty">${t('noResults')}</p>`;
  tsResults.hidden = false;
}
tsInput.addEventListener('input', renderSearch);
tsInput.addEventListener('focus', renderSearch);
tsInput.addEventListener('keydown', e => {
  if (e.key === 'Escape') { tsResults.hidden = true; tsInput.blur(); }
  if (e.key === 'Enter') { const first = $('.ts-item', tsResults); if (first) first.click(); }
});
tsResults.addEventListener('click', e => {
  const a = e.target.closest('.ts-item'); if (!a) return;
  tsResults.hidden = true; tsInput.value = '';
  if (a.dataset.ex) setTimeout(() => { $('#exSearch').value = a.dataset.ex; renderExchanges(); }, 0);
  if (a.dataset.pat) setTimeout(() => { patCat = 'all'; $('#patSearch').value = a.dataset.pat; renderPatterns(); }, 0);
});
document.addEventListener('click', e => {
  if (!e.target.closest('#topSearch')) tsResults.hidden = true;
  if (!e.target.closest('#langDrop')) langMenu.hidden = true;
  if (!e.target.closest('#exDrop')) exDrop.classList.remove('open');
});

let theme = store.get('tdx-theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
function applyTheme() { document.documentElement.dataset.theme = theme; $('#themeToggle').innerHTML = icon(theme === 'dark' ? 'sun' : 'moon'); }
$('#themeToggle').addEventListener('click', () => { theme = theme === 'dark' ? 'light' : 'dark'; store.set('tdx-theme', theme); applyTheme(); });
applyTheme();

// ---------- auth (demo) ----------
const modal = $('#modal');
function openModal(kind) {
  const signup = kind === 'signup';
  $('#modalTitle').textContent = t(signup ? 'signupTitle' : 'signinTitle');
  $('#authSubmit').textContent = t(signup ? 'createBtn' : 'loginBtn');
  $('#authSwitch').textContent = t(signup ? 'toSignin' : 'toSignup');
  $$('[data-only="signup"]', modal).forEach(el => { el.hidden = !signup; });
  modal.dataset.kind = kind;
  modal.hidden = false;
}
function closeModal() { modal.hidden = true; $('#authForm').reset(); }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-open]');
  if (b) { openModal(b.dataset.open); $('input[name="email"]', modal).focus(); }
});
$('#authSwitch').addEventListener('click', () => openModal(modal.dataset.kind === 'signup' ? 'signin' : 'signup'));
modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-close]')) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
$('#authForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const email = String(f.get('email')).trim();
  const name = String(f.get('name') || '').trim() || email.split('@')[0];
  // Demo only: keep name and email in this browser. The password is never stored.
  store.set('tdx-user', JSON.stringify({ name, email }));
  if (modal.dataset.kind === 'signup') { try { localStorage.removeItem('tdx-data'); } catch { } }
  location.href = 'dashboard.html';
});
const signedIn = () => !!store.get('tdx-user');
function applyAuthState() {
  if (!signedIn()) return;
  $$('.header-actions [data-open]').forEach(b => {
    if (b.dataset.open === 'signin') return b.remove();
    const a = document.createElement('a');
    a.className = b.className; a.href = 'dashboard.html'; a.dataset.i18n = 'myDash'; a.textContent = t('myDash');
    b.replaceWith(a);
  });
}
const openFromHash = () => { if (location.hash === '#signup' && !signedIn()) openModal('signup'); };
addEventListener('hashchange', openFromHash);

// ---------- misc ----------
$('#menuToggle').addEventListener('click', () => $('#nav').classList.toggle('open'));
$$('#nav a').forEach(a => a.addEventListener('click', () => $('#nav').classList.remove('open')));
const toTop = $('#toTop');
addEventListener('scroll', () => toTop.classList.toggle('show', scrollY > 600), { passive: true });
toTop.addEventListener('click', () => scrollTo({ top: 0 }));

const io = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  const el = entry.target, end = Number(el.dataset.count), suf = el.dataset.suffix || '';
  const start = performance.now();
  const step = n => {
    const p = Math.min(1, (n - start) / 1000);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  io.unobserve(el);
}));
$$('[data-count]').forEach(c => io.observe(c));

paintIcons();
applyLang();
openFromHash();
