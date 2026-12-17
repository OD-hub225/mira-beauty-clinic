/* Mira Beauty Clinic — app.js
   ---------------------------------------------------------------
   CLINIC SETTINGS: fill these in and the site updates everywhere.
   - whatsapp / phone / address: shown in the footer when filled.
   - hours / closedDays drive the booking calendar (0 = Sunday … 5 = Friday).
   Booking is a front-end prototype: "Book now" confirms on the page and
   sends nothing anywhere. Payment methods are listed in PAYMENTS below.
   --------------------------------------------------------------- */
const CLINIC = {
  instagram: 'mira_beauty_clinic_',
  whatsapp: '',
  phone: '',
  address: { ar: '', en: '' },
  mapsUrl: '',
  hours: { open: '11:00', close: '21:00', slotMinutes: 30, closedDays: [5] },
  bookingWindowDays: 21,
  minNoticeMinutes: 60
};

(() => {
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const IG_URL = `https://www.instagram.com/${CLINIC.instagram}/`;
const store = { get: k => { try { return localStorage.getItem(k); } catch (_) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} } };
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const arrow = `<svg class="ico-dir" aria-hidden="true"><use href="#i-arrow"/></svg>`;

/* ---------------- English copy (Arabic lives in the HTML) ---------------- */
const EN = {
  skip: 'Skip to content', navLabel: 'Main navigation', nav1: 'Treatments', nav2: 'The Mira method', nav3: 'Our story', nav4: 'FAQ',
  langAria: 'التبديل إلى العربية', langBtn: 'ع', langLong: 'العربية', ctaShort: 'Book now', menu: 'Menu', close: 'Close',
  cta1: 'Book your free consultation', cta2: 'Find your treatment',
  heroTitle: 'Your skin deserves a <em>plan</em>,<br>not a trend.',
  heroLead: 'At Mira, diagnosis comes before treatment: a protocol written for your skin alone, supervised by dermatologists, with results that still look like you.',
  proof1: 'women have trusted us since day one', proof2: 'follow our skin advice on Instagram',
  heroAlt: 'Glowing, healthy skin', chipA1: 'Dermatologist-supervised', chipA2: 'Every plan reviewed by a doctor',
  chipB1: 'Free consultation', chipB2: 'Skin analysis + treatment plan',
  finTitle: 'What’s bothering your skin today?',
  finSub: 'Pick what sounds like you. We’ll show how we think about it, and the plan we usually start with.',
  txTitle: 'Every treatment here <em>has a reason.</em>',
  mTitle: 'The plan matters<br>more than the <em>treatment.</em>',
  mSub: 'What worked for someone else may not work for you. So we never start a treatment before we understand your skin.',
  s1t: 'Consultation & skin analysis', s1d: 'Free. We examine your skin and listen: what you’ve tried, what bothers you, and what you want.',
  s2t: 'Your own protocol', s2d: 'A clear plan with treatments, number of sessions and cost, before you commit to anything.',
  s3t: 'Medically supervised sessions', s3d: 'Delivered under dermatologist supervision, with devices and medical products suited to your skin type.',
  s4t: 'Home routine & follow-up', s4d: 'We watch how your skin responds and adjust the plan when needed, with a simple routine that protects the result.',
  whyTitle: 'Why women choose Mira',
  w1k: 'Medical', w1t: 'Dermatologists, not package sellers', w1d: 'Every plan is overseen by a dermatologist. If you don’t need a treatment, we’ll tell you honestly.',
  w2k: 'Tailored', w2t: 'Chosen for our skin', w2d: 'Not every trending product suits us. We choose what is safe and effective for brown and darker skin tones.',
  w3k: 'Natural', w3t: 'Results that look like you', w3d: 'Measured doses, natural features. The goal is rested and radiant, not different.',
  w4t: 'Trust built one woman at a time', w4d: 'Since day one, passed on from each woman to her friends and sisters.',
  storyAlt: 'A woman with calm features and healthy skin',  stTitle: 'Mira is more than <em>a name.</em>',
  stP: 'The clinic carries the name of Mira, a name we hold with love and remember in our prayers. That is where our idea began: every woman who walks in is cared for with that same love, and we never stop chasing our dreams.',
  stQuote: '“Always chase your dreams, and remember Mira in your prayers.”', stLink: 'Watch the full story on Instagram',
  lovedT: 'Faces you know trust us', lovedS: 'Their real experiences are saved in our Instagram highlights. Tap any name to watch.',
  featK: 'As featured on', featQ: '“Filler isn’t only cosmetic. It’s also a way to improve skin quality and keep your natural features.”',
  faqTitle: 'Before you book', faqSub: 'Didn’t find your question? Message us on Instagram and we’ll answer.', faqLink: 'Message us directly',
  q1: 'Is the first consultation really free?', a1: 'Yes. We examine your skin and explain the right plan and its cost, with no obligation. The decision is yours.',
  q2: 'Who performs the treatments?', a2: 'All treatments are carried out under dermatologist supervision, and a doctor reviews every plan before we start.',
  q4: 'How much does treatment cost?', a4: 'It depends on your plan and number of sessions. You’ll know the full cost at your consultation, before committing to anything.',
  q5: 'When should a bride start her program?', a5: 'Ideally two to three months before the wedding, so we can treat first and then focus on glow, with nothing new in the final days.',
  q6: 'How does booking work?', a6: 'Choose your treatment, a time that suits you and how you’d like to pay, then tap Book now. Your booking is confirmed right away, and you can reschedule by messaging us.',
  finalT: 'Your skin starts with <em>a conversation.</em>', finalS: 'The first consultation is free, with no obligation.',
  ftrTag: 'Non-surgical aesthetic clinic, supervised by dermatologists.',
  bkTitle: 'Book your visit to Mira',
  protoT: 'Prototype for review', protoBy: 'Designed & built by'
};
const META = {
  ar: { title: document.title, desc: $('meta[name=description]').content },
  en: { title: 'Mira Beauty Clinic | Dermatologist-Supervised Non-Surgical Aesthetics',
        desc: 'Non-surgical aesthetic clinic supervised by dermatologists: acne and pigmentation protocols, Botox and filler, laser and bridal programs. Customized plans and a free consultation.' }
};

/* ---------------- Content data ---------------- */
const CATS = [
  { id: 'skin', ar: 'البشرة', en: 'Skin', img: '1713085085470-fba013d67e65',
    cap: { ar: 'نحدد السبب أولاً، ثم نختار العلاج.', en: 'We find the cause first, then choose the treatment.' } },
  { id: 'inject', ar: 'الحقن والنضارة', en: 'Injectables & glow', img: '1785861485926-93a13556d656',
    cap: { ar: 'جرعات مدروسة وملامح طبيعية، دائماً.', en: 'Measured doses and natural features, always.' } },
  { id: 'laser', ar: 'الليزر', en: 'Laser', img: '1785861775561-c6db7da314a0',
    cap: { ar: 'إعدادات مضبوطة على نوع بشرتك.', en: 'Settings matched to your skin type.' } },
  { id: 'bridal', ar: 'العرايس', en: 'Bridal', img: '1545266241-3516e2a6e016',
    cap: { ar: 'ابدئي مبكراً، واصلي يوم زفافك مشرقة.', en: 'Start early. Arrive at your wedding glowing.' } }
];

const SERVICES = [
  { id: 'acne', cat: 'skin',
    ar: ['بروتوكول علاج الحبوب', 'نحدد نوع الحبوب أولاً، هرمونية أو بكتيرية أو انسداد مسام، ثم تقشير طبي وتنظيف عميق وروتين منزلي مبني على التشخيص.'],
    en: ['Acne protocol', 'We identify your acne type first, hormonal, bacterial or congestion, then combine medical peels, deep cleansing and a home routine built on that diagnosis.'] },
  { id: 'pigment', cat: 'skin',
    ar: ['التصبغات والكلف', 'الكريمات وحدها نادراً ما تكون الحل. نعالج السبب بالتقشير الطبي والميزوثيرابي وتقنيات تفتيح آمنة على البشرة السمراء.'],
    en: ['Pigmentation & melasma', 'Creams alone are rarely the answer. We treat the cause with medical peels, mesotherapy and brightening methods that are safe on darker skin.'] },
  { id: 'scars', cat: 'skin',
    ar: ['آثار الحبوب والمسام', 'ميكرونيدلنغ وبلازما لتحفيز الكولاجين وتنعيم الملمس، بجلسات متباعدة تمنح بشرتك وقتاً للتجدد.'],
    en: ['Acne scars & pores', 'Microneedling and PRP to stimulate collagen and refine texture, spaced so your skin has time to rebuild.'] },
  { id: 'hydra', cat: 'skin',
    ar: ['تنظيف البشرة العميق والهيدرافيشل', 'تنظيف وتقشير وترطيب في جلسة واحدة، لبشرة مشرقة من أول زيارة وبدون فترة نقاهة.'],
    en: ['Deep cleanse & HydraFacial', 'Cleanse, exfoliate and hydrate in one session. Visible glow from the first visit, with no downtime.'] },
  { id: 'botox', cat: 'inject',
    ar: ['البوتوكس', 'يخفف خطوط التعبير ويحافظ على حيوية ملامحك. جرعات مدروسة، ووجه طبيعي لا متجمد.'],
    en: ['Botox', 'Softens expression lines while keeping your face alive. Measured doses: natural, never frozen.'] },
  { id: 'filler', cat: 'inject',
    ar: ['الفيلر', 'ليس للحجم فقط: يعيد التوازن للملامح ويحسن جودة البشرة مع الحفاظ على شكلك الطبيعي. شفاه، خدود، ذقن وخط الفك.'],
    en: ['Filler', 'Not just volume: it restores balance and improves skin quality while keeping your natural look. Lips, cheeks, chin and jawline.'] },
  { id: 'boosters', cat: 'inject',
    ar: ['حقن النضارة والميزوثيرابي', 'فيتامينات وهيالورونيك داخل الجلد لترطيب عميق ونضارة تدوم.'],
    en: ['Skin boosters & mesotherapy', 'Vitamins and hyaluronic acid delivered into the skin for deep hydration and lasting radiance.'] },
  { id: 'undereye', cat: 'inject',
    ar: ['الهالات السوداء', 'نحدد إن كانت تصبغاً أو رقة جلد أو فقدان حجم، ثم نختار العلاج المناسب لكل سبب.'],
    en: ['Dark circles', 'We find out whether it’s pigment, thin skin or volume loss, then choose the right fix for that cause.'] },
  { id: 'laserhair', cat: 'laser',
    ar: ['إزالة الشعر بالليزر', 'إعدادات مضبوطة على نوع بشرتك وشعرك، لنتائج فعالة وآمنة على البشرة الداكنة.'],
    en: ['Laser hair removal', 'Settings matched to your skin and hair type, for results that are effective and safe on darker skin.'] },
  { id: 'carbon', cat: 'laser',
    ar: ['الكاربون ليزر', 'جلسة سريعة لتنقية المسام وتوحيد اللون ولمعة فورية قبل المناسبات.'],
    en: ['Carbon laser peel', 'A quick session that clears pores, evens tone and gives an instant glow before events.'] },
  { id: 'bridal', cat: 'bridal',
    ar: ['برنامج العروس', 'خطة تبدأ قبل الزفاف بشهرين إلى ثلاثة: علاج، ثم نضارة، ثم جلسة أخيرة في التوقيت الصحيح. بلا تجارب في الأيام الأخيرة.'],
    en: ['Bridal glow program', 'A plan that starts two to three months before the wedding: treat, then glow, then a final session timed just right. No experiments in the last days.'] },
  { id: 'event', cat: 'bridal',
    ar: ['جلسة نضارة قبل المناسبة', 'لأخوات العروس ولكل مناسبة: تنظيف وترطيب ولمعة بدون احمرار.'],
    en: ['Pre-event glow session', 'For the bride’s sisters and every occasion: cleanse, hydrate and glow without redness.'] }
];
const CONSULT = { id: 'consult', ar: ['استشارة مجانية وتحليل بشرة'], en: ['Free consultation & skin analysis'] };
const svc = id => SERVICES.find(s => s.id === id) || CONSULT;

const CONCERNS = [
  { id: 'acne', ar: ['حبوب وبثور', 'الأكثر طلباً'], en: ['Breakouts', 'Most asked'], rec: ['acne', 'hydra'],
    h: { ar: 'ليست كل الحبوب متشابهة.', en: 'Not all acne is the same.' },
    p: { ar: 'الحبوب الهرمونية والبكتيرية وحبوب انسداد المسام لكل منها خطة مختلفة، لذلك نشخص قبل أن نعالج. وما نفع مع صديقتك قد لا ينفع معك.', en: 'Hormonal, bacterial and congestion acne each need a different plan, which is why we diagnose before we treat. What worked for your friend may not work for you.' },
    path: { ar: ['تحديد نوع الحبوب', 'تقشير طبي وتنظيف عميق', 'روتين منزلي ومتابعة'], en: ['Identify the acne type', 'Medical peel & deep cleanse', 'Home routine & follow-up'] } },
  { id: 'pigment', ar: ['تصبغات وكلف', 'بقع وعدم توحد'], en: ['Dark spots & melasma', 'Uneven tone'], rec: ['pigment', 'boosters'],
    h: { ar: 'الكريمات ليست دائماً الحل.', en: 'Creams are rarely the whole answer.' },
    p: { ar: 'نبحث عن السبب أولاً: شمس، هرمونات أو آثار حبوب. ثم نعالجه بطرق آمنة على البشرة السمراء حتى لا يعود التصبغ أقوى.', en: 'We look for the cause first: sun, hormones or post-acne marks. Then we treat it with methods that are safe on darker skin, so the pigment doesn’t come back stronger.' },
    path: { ar: ['معرفة سبب التصبغ', 'تقشير وميزو آمن', 'حماية يومية من الشمس'], en: ['Find the cause', 'Safe peels & mesotherapy', 'Daily sun protection'] } },
  { id: 'scars', ar: ['آثار حبوب ومسام', 'ملمس غير ناعم'], en: ['Scars & pores', 'Uneven texture'], rec: ['scars', 'hydra'],
    h: { ar: 'الآثار تحتاج كولاجين، لا كونسيلر.', en: 'Scars need collagen, not concealer.' },
    p: { ar: 'نهدئ أي حبوب نشطة أولاً، ثم نحفز البشرة لتبني نفسها من جديد بجلسات متباعدة ومدروسة.', en: 'We calm any active breakouts first, then stimulate your skin to rebuild itself with carefully spaced sessions.' },
    path: { ar: ['تهدئة الحبوب النشطة', 'ميكرونيدلنغ أو بلازما', 'جلسات متباعدة للتجدد'], en: ['Calm active breakouts', 'Microneedling or PRP', 'Spaced sessions to rebuild'] } },
  { id: 'dull', ar: ['بشرة باهتة', 'تعب وجفاف'], en: ['Dull, tired skin', 'Dry or lifeless'], rec: ['hydra', 'boosters'],
    h: { ar: 'البهتان غالباً انسداد وجفاف.', en: 'Dullness is usually congestion and dehydration.' },
    p: { ar: 'تنظيف عميق مع ترطيب من الداخل يعيد الإشراقة بسرعة، ثم روتين بسيط يحافظ عليها.', en: 'A deep cleanse with hydration from within brings the glow back fast, then a simple routine keeps it there.' },
    path: { ar: ['تنظيف عميق', 'ترطيب من الداخل', 'روتين بسيط للحفاظ'], en: ['Deep cleanse', 'Hydrate from within', 'A simple routine to keep it'] } },
  { id: 'lines', ar: ['خطوط وتجاعيد', 'جبهة وحول العين'], en: ['Fine lines', 'Forehead & eyes'], rec: ['botox', 'boosters'],
    h: { ar: 'جرعات صغيرة، وحركة طبيعية.', en: 'Small doses, natural movement.' },
    p: { ar: 'الهدف أن يلاحظ الناس أنكِ مرتاحة، لا أن يعرفوا ماذا فعلتِ.', en: 'The goal is for people to notice you look rested, not to guess what you had done.' },
    path: { ar: ['تقييم حركة الوجه', 'جرعة مدروسة', 'مراجعة النتيجة'], en: ['Assess facial movement', 'A measured dose', 'Review the result'] } },
  { id: 'hair', ar: ['شعر غير مرغوب', 'وجه وجسم'], en: ['Unwanted hair', 'Face & body'], rec: ['laserhair'],
    h: { ar: 'الليزر الصحيح لبشرتك.', en: 'The right laser for your skin.' },
    p: { ar: 'نضبط الإعدادات على نوع بشرتك وشعرك حتى يبقى العلاج آمناً وفعالاً على البشرة الداكنة.', en: 'We match the settings to your skin and hair type so treatment stays safe and effective on darker skin.' },
    path: { ar: ['تقييم البشرة والشعر', 'جلسات بإعدادات مناسبة', 'جلسات تقوية عند الحاجة'], en: ['Skin & hair assessment', 'Sessions with matched settings', 'Top-ups when needed'] } },
  { id: 'eyes', ar: ['هالات سوداء', 'تحت العين'], en: ['Dark circles', 'Under the eyes'], rec: ['undereye'],
    h: { ar: 'نفس الشكل، أسباب مختلفة.', en: 'Same look, different causes.' },
    p: { ar: 'قد تكون الهالات تصبغاً أو رقة في الجلد أو فقدان حجم. كل سبب يحتاج علاجاً مختلفاً.', en: 'Dark circles can be pigment, thin skin or volume loss. Each one needs a different fix.' },
    path: { ar: ['تحديد السبب', 'علاج السبب لا الشكل', 'ترطيب وحماية'], en: ['Find the cause', 'Treat the cause, not the look', 'Hydrate & protect'] } },
  { id: 'bride', ar: ['عروس قريباً', 'تجهيز الزفاف'], en: ['Getting married', 'Wedding prep'], rec: ['bridal', 'event'],
    h: { ar: 'نصيحتنا للعروس: ابدئي مبكراً.', en: 'Our advice to brides: start early.' },
    p: { ar: 'خطة تبدأ قبل الزفاف بأسابيع تعني ألا تجربي شيئاً جديداً في الأيام الأخيرة. فقط إشراقة.', en: 'A plan that starts weeks ahead means nothing new in the final days. Only glow.' },
    path: { ar: ['خطة قبل الزفاف بأشهر', 'علاج ثم نضارة', 'جلسة أخيرة في توقيتها'], en: ['Start months ahead', 'Treat, then glow', 'Final session timed right'] } }
];

const PAYMENTS = [
  { id: 'clinic', ic: 'i-cash', ar: ['الدفع في العيادة', 'نقداً أو بالبطاقة يوم الزيارة'], en: ['Pay at the clinic', 'Cash or card on the day'] },
  { id: 'bankak', ic: 'i-phone', ar: ['بنكك', 'تحويل عبر تطبيق بنك الخرطوم'], en: ['Bankak', 'Transfer with the Bank of Khartoum app'] },
  { id: 'fawry', ic: 'i-phone', ar: ['فوري', 'تحويل عبر تطبيق فوري'], en: ['Fawry', 'Transfer with the Fawry app'] },
  { id: 'card', ic: 'i-card', ar: ['بطاقة بنكية', 'فيزا أو ماستركارد'], en: ['Bank card', 'Visa or Mastercard'] }
];
const pay = id => PAYMENTS.find(p => p.id === id) || PAYMENTS[0];

const HL = 'https://www.instagram.com/stories/highlights/';
const NAMES = [
  ['دعاء حيدر', 'Duaa Haidar', '18174542641396227'], ['ريرا عوض', 'Rira Awad', '18186309622418999'],
  ['ندى القلعة', 'Nada Al-Qalaa', '17926451163346889'], ['سندس صديق', 'Sundus Siddig', '18146107336461636'],
  ['شوشو', 'Shosho', '18324605536118425'], ['إسراء سليمان', 'Esraa Suliman', '18171798415352660'],
  ['تتو', 'Tato', '18023121230681059'], ['آراء العميلات', 'Client reviews', '18086398244313457', 1],
  ['المزيد من الآراء', 'More reviews', '18071712863256617', 1]
];

const TICKER = {
  ar: ['بإشراف أطباء جلدية', 'بروتوكولات مخصصة', '+10,000 سيدة وثقت بنا', 'استشارة مجانية', 'برامج العرايس', 'مختارة لبشرتنا'],
  en: ['Dermatologist-supervised', 'Customized protocols', '10,000+ women trust us', 'Free consultation', 'Bridal programs', 'Chosen for our skin']
};

const UI = {
  ar: { book: 'احجزي', finderK: 'كيف نفكر فيها', path: 'مسار العلاج المعتاد', bookThis: 'احجزي استشارة لهذا', note: 'الخطة النهائية تُحدد بعد فحص بشرتك في الاستشارة.',
    steps: ['الخدمة', 'الموعد', 'بياناتك', 'الدفع والتأكيد'], next: 'متابعة', back: 'رجوع', done: 'تم',
    consultS: 'لستِ متأكدة؟ ابدئي من هنا', consultB: 'مجانية', orPick: 'أو اختاري علاجاً محدداً',
    pickDay: 'اختاري اليوم', pickTime: 'اختاري الوقت', today: 'اليوم', tomorrow: 'غداً',
    morning: 'صباحاً', afternoon: 'بعد الظهر', evening: 'مساءً', noSlots: 'لا توجد مواعيد متبقية في هذا اليوم. اختاري يوماً آخر.',
    name: 'الاسم', namePh: 'اسمك الكامل', phone: 'رقم الهاتف', phoneSub: '(يفضل واتساب)', first: 'هل هذه زيارتك الأولى؟', yes: 'نعم، أول مرة', no: 'زرتكم من قبل',
    reach: 'كيف نتواصل معكِ؟', wa: 'واتساب', call: 'اتصال', notes: 'ملاحظات', optional: '(اختياري)', notesPh: 'مثلاً: حساسية من منتج معين، أو تاريخ زفافك',
    nameErr: 'اكتبي اسمك من فضلك', phoneErr: 'رقم الهاتف غير صحيح', needTime: 'اختاري اليوم والوقت للمتابعة', needDay: 'اختاري يوماً أولاً',
    rTx: 'الخدمة', rDate: 'التاريخ', rTime: 'الوقت', rName: 'الاسم', rPhone: 'الهاتف', rPay: 'الدفع', edit: 'تعديل',
    payT: 'طريقة الدفع', due: 'المستحق الآن', free: 'مجاناً', dueLater: 'يُحدد بعد الاستشارة', payNote: 'لا يُخصم أي مبلغ الآن. تدفعين بالطريقة التي اخترتِها بعد تأكيد خطتك.',
    bookNow: 'احجزي الآن',
    doneT: 'تم تأكيد حجزك', doneP: (d, tm) => `نراكِ يوم ${d} الساعة ${tm}. سيصلك تأكيد الحجز، وسنذكّرك قبل موعدك بيوم.`,
    ref: 'رقم الحجز', cal: 'أضيفي للتقويم',
    msgHi: 'حجز في عيادة ميرا للتجميل', msgFirst: 'زيارة أولى', msgReach: 'التواصل عبر', msgNotes: 'ملاحظات', msgRef: 'رقم الحجز',
    calT: 'موعد في عيادة ميرا للتجميل', stepOf: (a, b) => `الخطوة ${a} من ${b}` },
  en: { book: 'Book', finderK: 'How we see it', path: 'The usual path', bookThis: 'Book a consultation for this', note: 'Your final plan is set after we examine your skin at the consultation.',
    steps: ['Treatment', 'Date & time', 'Your details', 'Payment & confirm'], next: 'Continue', back: 'Back', done: 'Done',
    consultS: 'Not sure yet? Start here', consultB: 'FREE', orPick: 'Or choose a specific treatment',
    pickDay: 'Pick a day', pickTime: 'Pick a time', today: 'Today', tomorrow: 'Tomorrow',
    morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening', noSlots: 'No times left on this day. Please pick another day.',
    name: 'Full name', namePh: 'Your full name', phone: 'Phone number', phoneSub: '(WhatsApp preferred)', first: 'Is this your first visit?', yes: 'Yes, first time', no: 'I’ve visited before',
    reach: 'How should we reach you?', wa: 'WhatsApp', call: 'Phone call', notes: 'Notes', optional: '(optional)', notesPh: 'e.g. an allergy, or your wedding date',
    nameErr: 'Please enter your name', phoneErr: 'Please enter a valid phone number', needTime: 'Pick a day and time to continue', needDay: 'Pick a day first',
    rTx: 'Treatment', rDate: 'Date', rTime: 'Time', rName: 'Name', rPhone: 'Phone', rPay: 'Payment', edit: 'Edit',
    payT: 'Payment method', due: 'Due now', free: 'Free', dueLater: 'Set at your consultation', payNote: 'Nothing is charged now. You pay with the method you chose once your plan is confirmed.',
    bookNow: 'Book now',
    doneT: 'You’re booked', doneP: (d, tm) => `See you on ${d} at ${tm}. Your confirmation is on its way, and we’ll remind you a day before.`,
    ref: 'Booking no.', cal: 'Add to calendar',
    msgHi: 'Booking at Mira Beauty Clinic', msgFirst: 'First visit', msgReach: 'Contact via', msgNotes: 'Notes', msgRef: 'Booking no.',
    calT: 'Mira Beauty Clinic appointment', stepOf: (a, b) => `Step ${a} of ${b}` }
};

/* ---------------- i18n engine ---------------- */
const AR = { text: {}, alt: {}, aria: {} };
$$('[data-i18n]').forEach(el => { AR.text[el.dataset.i18n] = el.innerHTML; });
$$('[data-i18n-alt]').forEach(el => { AR.alt[el.dataset.i18nAlt] = el.getAttribute('alt'); });
$$('[data-i18n-aria]').forEach(el => { AR.aria[el.dataset.i18nAria] = el.getAttribute('aria-label'); });
AR.aria.navLabel = 'القائمة الرئيسية';

const qsLang = new URLSearchParams(location.search).get('lang');
let lang = ['ar', 'en'].includes(qsLang) ? qsLang : (store.get('mira.lang') || 'ar');
const t = () => UI[lang];
const L = obj => obj[lang];

function applyLang(first) {
  const html = document.documentElement;
  html.lang = lang; html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; const v = lang === 'ar' ? AR.text[k] : EN[k]; if (v != null) el.innerHTML = v; });
  $$('[data-i18n-alt]').forEach(el => { const k = el.dataset.i18nAlt; el.alt = lang === 'ar' ? AR.alt[k] : EN[k]; });
  $$('[data-i18n-aria]').forEach(el => { const k = el.dataset.i18nAria; el.setAttribute('aria-label', lang === 'ar' ? AR.aria[k] : EN[k]); });
  document.title = META[lang].title;
  $('meta[name=description]').content = META[lang].desc;
  splitHero();
  renderTicker(); renderFinder(); renderTabs(); renderTx(false); renderNames(); renderContact();
  if (!$('#booking').hidden) renderBooking();
  if (!first) {
    store.set('mira.lang', lang);
    try { const u = new URL(location.href); u.searchParams.set('lang', lang); history.replaceState(null, '', u); } catch (_) {}
  }
}
document.addEventListener('click', e => {
  if (e.target.closest('[data-lang-toggle]')) { lang = lang === 'ar' ? 'en' : 'ar'; applyLang(false); }
});

/* ---------------- Hero headline split ---------------- */
function splitHero() {
  const h = $('#heroTitle'); let i = 0;
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          const s = document.createElement('span'); s.style.setProperty('--i', i++); s.textContent = part;
          w.appendChild(s); frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
  };
  walk(h);
}

/* ---------------- Ticker ---------------- */
function renderTicker() {
  const sep = `<svg aria-hidden="true"><use href="#i-spark"/></svg>`;
  const set = L(TICKER).map(x => `<span>${esc(x)}${sep}</span>`).join('');
  $('#ticker').innerHTML = set.repeat(4);
}

/* ---------------- Finder ---------------- */
let concern = 'acne';
function renderFinder(animate) {
  $('#concerns').innerHTML = CONCERNS.map(c => `
    <button class="cbtn" role="tab" type="button" id="c-${c.id}" aria-selected="${c.id === concern}" aria-controls="result" data-concern="${c.id}">
      <span>${esc(L(c)[0])}<small>${esc(L(c)[1])}</small></span><i>${c.id === concern ? icon('i-check') : ''}</i>
    </button>`).join('');
  const c = CONCERNS.find(x => x.id === concern);
  const r = $('#result');
  r.setAttribute('aria-labelledby', `c-${c.id}`); r.setAttribute('role', 'tabpanel');
  r.innerHTML = `
    <p class="result__k">${t().finderK}</p>
    <div><h3 class="result__h">${esc(L(c.h))}</h3><p class="result__p">${esc(L(c.p))}</p></div>
    <div><p class="result__k" style="margin-top:22px">${t().path}</p><ol class="path">${L(c.path).map(p => `<li>${esc(p)}</li>`).join('')}</ol></div>
    <div class="result__tx">${c.rec.map(id => `<span>${esc(L(svc(id))[0])}</span>`).join('')}</div>
    <div class="result__foot"><button class="btn btn--ink" type="button" data-book="${c.rec[0]}"><span>${t().bookThis}</span>${arrow}</button><p class="result__note">${t().note}</p></div>`;
  if (animate) { r.classList.remove('swap'); void r.offsetWidth; r.classList.add('swap'); }
}
$('#concerns').addEventListener('click', e => {
  const b = e.target.closest('[data-concern]'); if (!b || b.dataset.concern === concern) return;
  concern = b.dataset.concern; renderFinder(true);
  $(`#c-${concern}`).focus({ preventScroll: true });
  if (innerWidth < 900) $('#result').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
});
$('#concerns').addEventListener('keydown', e => rovingKeys(e, '[data-concern]'));

function rovingKeys(e, sel) {
  const keys = ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'];
  if (!keys.includes(e.key)) return;
  const items = $$(sel, e.currentTarget); const i = items.indexOf(document.activeElement); if (i < 0) return;
  e.preventDefault();
  const rtl = document.dir === 'rtl';
  let n = i;
  if (e.key === 'Home') n = 0; else if (e.key === 'End') n = items.length - 1;
  else if (e.key === 'ArrowDown' || e.key === (rtl ? 'ArrowLeft' : 'ArrowRight')) n = (i + 1) % items.length;
  else n = (i - 1 + items.length) % items.length;
  items[n].click(); items[n].focus();
}

/* ---------------- Treatments ---------------- */
let cat = 'skin';
const uimg = (id, w, h) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=70`;
function renderTabs() {
  $('#txTabs').innerHTML = CATS.map(c => `<button class="tab" role="tab" type="button" id="tab-${c.id}" aria-selected="${c.id === cat}" aria-controls="txList" data-cat="${c.id}">${esc(L(c))}</button>`).join('');
  const m = $('#txMedia');
  if (!m.children.length) {
    m.innerHTML = CATS.map(c => `<img data-img="${c.id}" src="${uimg(c.img, 800, 1000)}" srcset="${uimg(c.img, 560, 700)} 560w, ${uimg(c.img, 800, 1000)} 800w" sizes="(max-width:900px) 90vw, 34vw" width="800" height="1000" loading="lazy" decoding="async" alt="">`).join('') + '<figcaption></figcaption>';
  }
  CATS.forEach(c => { $(`[data-img="${c.id}"]`, m).alt = L(c.cap); });
}
function renderTx(animate) {
  const list = SERVICES.filter(s => s.cat === cat);
  $('#txList').setAttribute('aria-labelledby', `tab-${cat}`);
  $('#txList').setAttribute('role', 'tabpanel');
  $('#txList').innerHTML = list.map((s, i) => `
    <li class="svc${animate ? ' in' : ''}" style="--i:${i}">
      <span class="svc__n">${String(i + 1).padStart(2, '0')}</span>
      <h3>${esc(L(s)[0])}</h3>
      <p>${esc(L(s)[1])}</p>
      <button class="svc__go" type="button" data-book="${s.id}" aria-label="${esc(t().book + ' — ' + L(s)[0])}"><span>${t().book}</span>${arrow}</button>
    </li>`).join('');
  $$('#txMedia img').forEach(im => im.classList.toggle('on', im.dataset.img === cat));
  $('#txMedia figcaption').textContent = L(CATS.find(c => c.id === cat).cap);
}
$('#txTabs').addEventListener('click', e => {
  const b = e.target.closest('[data-cat]'); if (!b || b.dataset.cat === cat) return;
  cat = b.dataset.cat;
  $$('.tab', $('#txTabs')).forEach(x => x.setAttribute('aria-selected', x.dataset.cat === cat));
  renderTx(true);
});
$('#txTabs').addEventListener('keydown', e => rovingKeys(e, '[data-cat]'));
$('#txList').addEventListener('pointermove', e => {
  const li = e.target.closest('.svc'); if (!li) return;
  const r = li.getBoundingClientRect();
  li.style.setProperty('--mx', `${e.clientX - r.left}px`); li.style.setProperty('--my', `${e.clientY - r.top}px`);
});

/* ---------------- Names + contact ---------------- */
function renderNames() {
  $('#names').innerHTML = NAMES.map(([ar, en, id, isReview]) => {
    const n = lang === 'ar' ? ar : en;
    const badge = isReview ? `<svg aria-hidden="true" style="font-size:.7rem"><use href="#i-spark"/></svg>` : esc([...n][0]);
    return `<li><a href="${HL}${id}/" target="_blank" rel="noopener"><i><span>${badge}</span></i>${esc(n)}</a></li>`;
  }).join('');
}
function renderContact() {
  let h = `<a href="${IG_URL}" target="_blank" rel="noopener">${icon('i-ig')}@${CLINIC.instagram}</a>`;
  if (CLINIC.whatsapp) h += `<a href="https://wa.me/${CLINIC.whatsapp}" target="_blank" rel="noopener">${icon('i-wa')}+${CLINIC.whatsapp}</a>`;
  if (CLINIC.phone) h += `<a href="tel:${CLINIC.phone.replace(/\s/g, '')}">${esc(CLINIC.phone)}</a>`;
  const addr = L(CLINIC.address);
  if (addr) h += CLINIC.mapsUrl ? `<a href="${CLINIC.mapsUrl}" target="_blank" rel="noopener" style="direction:inherit">${esc(addr)}</a>` : `<address>${esc(addr)}</address>`;
  $('#ftrContact').innerHTML = h;
}

/* ---------------- Scroll effects ---------------- */
const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
}), { threshold: .14, rootMargin: '0px 0px -40px 0px' });
$$('.rv').forEach(el => io.observe(el));

const countIO = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return; countIO.unobserve(en.target);
  const el = en.target, to = +el.dataset.count;
  if (reduced) return;
  const t0 = performance.now(), dur = 1600;
  const tick = now => {
    const p = Math.min(1, (now - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - p, 3)));
    el.textContent = v.toLocaleString('en-US'); if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}), { threshold: .6 });
$$('[data-count]').forEach(el => countIO.observe(el));

const hdr = $('#hdr'), mbar = $('#mbar'), arch = $('.arch');
let lastY = scrollY, nearEnd = false;
function onScroll() {
  const y = scrollY;
  hdr.classList.toggle('is-solid', y > 12);
  const menuOpen = !$('#mnav').hidden;
  hdr.classList.toggle('is-hidden', !menuOpen && y > 640 && y > lastY + 2);
  if (y < lastY - 2) hdr.classList.remove('is-hidden');
  mbar.classList.toggle('on', y > innerHeight * .7 && !nearEnd && $('#booking').hidden);
  if (!reduced && arch && y < innerHeight * 1.2) arch.style.transform = `translate3d(0, ${y * 0.07}px, 0)`;
  lastY = y;
}
addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
new IntersectionObserver(es => { nearEnd = es.some(e => e.isIntersecting); onScroll(); }, { threshold: 0 })
  .observe($('.final'));

const navLinks = $$('.nav a');
const navIO = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
['top', 'finder', 'treatments', 'method', 'story', 'faq'].forEach(id => navIO.observe(document.getElementById(id)));

/* ---------------- Mobile menu ---------------- */
const burger = $('.burger'), mnav = $('#mnav');
function setMenu(open) {
  burger.setAttribute('aria-expanded', open);
  if (open) { mnav.hidden = false; mnav.classList.add('is-open'); document.body.classList.add('lock'); hdr.classList.remove('is-hidden'); hdr.classList.add('is-solid'); }
  else { mnav.hidden = true; mnav.classList.remove('is-open'); if ($('#booking').hidden) document.body.classList.remove('lock'); onScroll(); }
}
burger.addEventListener('click', () => setMenu(mnav.hidden));
mnav.addEventListener('click', e => { if (e.target.closest('a,[data-book]')) setMenu(false); });
addEventListener('resize', () => { if (innerWidth > 900 && !mnav.hidden) setMenu(false); });

/* ---------------- Toast ---------------- */
let toastT;
function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 3200);
}

/* =====================================================================
   BOOKING
   ===================================================================== */
const bk = $('#booking'), bkBody = $('#bkBody'), bkNext = $('#bkNext'), bkBack = $('#bkBack'), bkHint = $('#bkHint');
const saved = (() => { try { return JSON.parse(store.get('mira.contact') || '{}'); } catch (_) { return {}; } })();
const B = { step: 0, max: 0, service: 'consult', date: null, time: null, name: saved.name || '', cc: saved.cc || '+249', phone: saved.phone || '', first: 'yes', reach: 'wa', notes: '', ref: '', pay: 'clinic' };
let lastFocus = null;
const COUNTRIES = [['+249', 'SD'], ['+20', 'EG'], ['+966', 'SA'], ['+971', 'AE'], ['+974', 'QA'], ['+965', 'KW'], ['+968', 'OM'], ['+973', 'BH'], ['+44', 'UK'], ['+1', 'US']];

const pad = n => String(n).padStart(2, '0');
const isoDate = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseISO = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const loc = () => lang === 'ar' ? 'ar-u-nu-latn' : 'en-US';
const toMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const fmtTime = s => { const d = new Date(2000, 0, 1, ...s.split(':').map(Number)); return d.toLocaleTimeString(loc(), { hour: 'numeric', minute: '2-digit' }); };
const fmtDate = s => parseISO(s).toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long' });

function slotsFor(dateStr) {
  const { open, close, slotMinutes } = CLINIC.hours, out = [];
  const now = new Date(), isToday = dateStr === isoDate(now);
  const nowMin = now.getHours() * 60 + now.getMinutes() + CLINIC.minNoticeMinutes;
  for (let m = toMin(open); m + slotMinutes <= toMin(close); m += slotMinutes) {
    const s = `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
    out.push({ s, m, ok: !isToday || m >= nowMin });
  }
  return out;
}
function days() {
  const out = [], base = new Date(); base.setHours(0, 0, 0, 0);
  for (let i = 0; i < CLINIC.bookingWindowDays; i++) {
    const d = new Date(base); d.setDate(base.getDate() + i);
    const iso = isoDate(d), closed = CLINIC.hours.closedDays.includes(d.getDay());
    out.push({ d, iso, i, open: !closed && slotsFor(iso).some(x => x.ok) });
  }
  return out;
}
const phoneDigits = () => B.phone.replace(/\D/g, '').replace(/^0+/, '');
const valid = {
  0: () => !!B.service,
  1: () => !!(B.date && B.time && slotsFor(B.date).some(x => x.s === B.time && x.ok)),
  2: () => B.name.trim().length >= 2 && /^\d{7,12}$/.test(phoneDigits())
};

function openBooking(service) {
  if (!mnav.hidden) setMenu(false);
  lastFocus = document.activeElement;
  if (B.step === 4) resetBooking();
  // A treatment chosen on the page skips straight to date & time.
  if (service) { B.service = service; if (B.step === 0) { B.step = 1; B.max = Math.max(B.max, 1); } }
  bk.hidden = false; bk.classList.remove('closing');
  document.body.classList.add('lock'); mbar.classList.remove('on');
  renderBooking();
  requestAnimationFrame(() => $('.bk__panel', bk).focus());
}
function closeBooking() {
  bk.classList.add('closing');
  const fin = () => {
    bk.hidden = true; bk.classList.remove('closing');
    if (mnav.hidden) document.body.classList.remove('lock');
    if (B.step === 4) resetBooking();
    onScroll();
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  };
  if (reduced) fin(); else setTimeout(fin, 280);
}
function resetBooking() {
  Object.assign(B, { step: 0, max: 0, service: 'consult', date: null, time: null, first: 'yes', reach: 'wa', notes: '', ref: '', pay: 'clinic' });
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-book]');
  if (b) { e.preventDefault(); openBooking(b.dataset.book || null); }
  if (e.target.closest('[data-bk-close]')) closeBooking();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!bk.hidden) closeBooking(); else if (!mnav.hidden) { setMenu(false); burger.focus(); }
  }
  if (e.key === 'Tab' && !bk.hidden) {
    const f = $$('button:not([disabled]),input,select,textarea,a[href],[tabindex]:not([tabindex="-1"])', bk).filter(x => x.offsetParent !== null && getComputedStyle(x).visibility !== 'hidden');
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === $('.bk__panel', bk))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

function renderBooking(dir = 'fwd') {
  const u = t();
  $('#bkSteps').innerHTML = u.steps.map((s, i) => {
    const cls = B.step === 4 || i < B.step ? 'is-done' : i === B.step ? 'is-on' : '';
    const can = B.step !== 4 && i < B.step;
    return `<li class="${cls}"><button type="button" ${can ? `data-goto="${i}"` : 'disabled'} aria-current="${i === B.step ? 'step' : 'false'}"><span>${String(i + 1).padStart(2, '0')} · ${esc(s)}</span></button></li>`;
  }).join('');
  $('#bkSteps').setAttribute('aria-label', B.step < 4 ? u.stepOf(B.step + 1, 4) : u.doneT);
  const views = [viewService, viewTime, viewDetails, viewReview, viewDone];
  bkBody.innerHTML = `<div class="bk__view${dir === 'back' ? ' back' : ''}">${views[B.step]()}</div>`;
  bkBody.scrollTop = 0;
  // footer
  bkBack.textContent = u.back;
  bkBack.classList.toggle('is-hidden', B.step === 0 || B.step === 4);
  bkHint.textContent = ''; bkHint.classList.remove('err');
  if (B.step === 3) bkNext.innerHTML = `${icon('i-check')}<span>${u.bookNow}</span>`;
  else if (B.step === 4) bkNext.innerHTML = `<span>${u.done}</span>`;
  else bkNext.innerHTML = `<span>${u.next}</span>${arrow}`;
  if (B.step === 1) afterTimeRender();
  if (B.step === 2) afterDetailsRender();
}

function viewService() {
  const u = t(), on = id => B.service === id;
  let h = `<button type="button" class="opt-consult" role="radio" aria-checked="${on('consult')}" data-svc="consult">
      <span class="radio"></span><span><span class="t">${esc(L(CONSULT)[0])}</span><span class="s">${u.consultS}</span></span><span class="b">${u.consultB}</span></button>
    <span class="bk__lbl">${u.orPick}</span>`;
  CATS.forEach(c => {
    h += `<div class="opt-group"><h4>${esc(L(c))}</h4><div class="opts" role="radiogroup" aria-label="${esc(L(c))}">` +
      SERVICES.filter(s => s.cat === c.id).map(s => `<button type="button" class="opt" role="radio" aria-checked="${on(s.id)}" data-svc="${s.id}"><span class="radio"></span>${esc(L(s)[0])}</button>`).join('') +
      `</div></div>`;
  });
  return h;
}

function viewTime() {
  const u = t(), ds = days();
  if (!B.date || !ds.find(d => d.iso === B.date && d.open)) { const f = ds.find(d => d.open); B.date = f ? f.iso : null; B.time = null; }
  const dayBtns = ds.map(d => {
    const top = d.i === 0 ? u.today : d.i === 1 ? u.tomorrow : d.d.toLocaleDateString(loc(), { weekday: 'short' });
    return `<button type="button" class="day" role="radio" aria-checked="${B.date === d.iso}" data-day="${d.iso}" ${d.open ? '' : 'disabled'} aria-label="${esc(d.d.toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long' }))}">
      <span class="dw">${esc(top)}</span><span class="dn">${d.d.getDate()}</span><span class="dm">${esc(d.d.toLocaleDateString(loc(), { month: 'short' }))}</span></button>`;
  }).join('');
  return `<span class="bk__lbl">${u.pickDay}</span><div class="days" role="radiogroup" aria-label="${u.pickDay}">${dayBtns}</div>
    <span class="bk__lbl">${u.pickTime}</span><div id="slotWrap">${slotsHTML()}</div>`;
}
function slotsHTML() {
  const u = t();
  if (!B.date) return `<p class="empty">${u.needDay}</p>`;
  const sl = slotsFor(B.date);
  if (!sl.some(x => x.ok)) return `<p class="empty">${u.noSlots}</p>`;
  const groups = [[u.morning, x => x.m < 720], [u.afternoon, x => x.m >= 720 && x.m < 960], [u.evening, x => x.m >= 960]];
  return groups.map(([name, f]) => {
    const g = sl.filter(f); if (!g.length) return '';
    return `<div class="slots-group"><h5>${name}</h5><div class="slots" role="radiogroup" aria-label="${name}">` +
      g.map(x => `<button type="button" class="slot" role="radio" aria-checked="${B.time === x.s}" data-slot="${x.s}" ${x.ok ? '' : 'disabled'}>${esc(fmtTime(x.s))}</button>`).join('') + '</div></div>';
  }).join('');
}
function afterTimeRender() {
  const sel = $('.day[aria-checked=true]', bkBody);
  if (sel) sel.scrollIntoView({ block: 'nearest', inline: 'center' });
}

function viewDetails() {
  const u = t();
  const cc = COUNTRIES.map(([c, n]) => `<option value="${c}" ${B.cc === c ? 'selected' : ''}>${n} ${c}</option>`).join('');
  return `
    <div class="fld"><label for="fName">${u.name}</label>
      <input class="inp" id="fName" name="name" autocomplete="name" placeholder="${esc(u.namePh)}" value="${esc(B.name)}" maxlength="60" aria-describedby="eName">
      <span class="err-msg" id="eName"></span></div>
    <div class="fld"><label for="fPhone">${u.phone} <small>${u.phoneSub}</small></label>
      <div class="phone"><select class="inp" id="fCc" aria-label="Country code">${cc}</select>
      <input class="inp" id="fPhone" name="tel" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="9X XXX XXXX" value="${esc(B.phone)}" maxlength="18" aria-describedby="ePhone"></div>
      <span class="err-msg" id="ePhone"></span></div>
    <div class="row2">
      <div class="fld"><label>${u.first}</label><div class="seg" role="radiogroup" aria-label="${esc(u.first)}">
        <button type="button" role="radio" data-first="yes" aria-checked="${B.first === 'yes'}">${u.yes}</button>
        <button type="button" role="radio" data-first="no" aria-checked="${B.first === 'no'}">${u.no}</button></div></div>
      <div class="fld"><label>${u.reach}</label><div class="seg" role="radiogroup" aria-label="${esc(u.reach)}">
        <button type="button" role="radio" data-reach="wa" aria-checked="${B.reach === 'wa'}">${icon('i-wa')}${u.wa}</button>
        <button type="button" role="radio" data-reach="call" aria-checked="${B.reach === 'call'}">${u.call}</button></div></div>
    </div>
    <div class="fld"><label for="fNotes">${u.notes} <small>${u.optional}</small></label>
      <textarea class="inp" id="fNotes" rows="3" maxlength="400" placeholder="${esc(u.notesPh)}">${esc(B.notes)}</textarea></div>`;
}
function afterDetailsRender() {
  const n = $('#fName'), p = $('#fPhone');
  n.addEventListener('input', () => { B.name = n.value; if (n.classList.contains('bad') && B.name.trim().length >= 2) { n.classList.remove('bad'); $('#eName').textContent = ''; } });
  p.addEventListener('input', () => { B.phone = p.value.replace(/[^\d\s-]/g, ''); if (p.value !== B.phone) p.value = B.phone; if (p.classList.contains('bad') && /^\d{7,12}$/.test(phoneDigits())) { p.classList.remove('bad'); $('#ePhone').textContent = ''; } });
  $('#fCc').addEventListener('change', e => { B.cc = e.target.value; });
  $('#fNotes').addEventListener('input', e => { B.notes = e.target.value; });
  [n, p].forEach(el => el.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); next(); } }));
  if (!B.name && matchMedia('(pointer:fine)').matches) n.focus();
}
function showDetailErrors() {
  const u = t(); let firstBad = null;
  if (B.name.trim().length < 2) { $('#fName').classList.add('bad'); $('#eName').textContent = u.nameErr; firstBad = firstBad || $('#fName'); }
  if (!/^\d{7,12}$/.test(phoneDigits())) { $('#fPhone').classList.add('bad'); $('#ePhone').textContent = u.phoneErr; firstBad = firstBad || $('#fPhone'); }
  if (firstBad) firstBad.focus();
}

function viewReview() {
  const u = t();
  const row = (k, v, step) => `<div class="sum__row"><dt>${k}</dt><dd>${v}</dd><button type="button" data-goto="${step}">${u.edit}</button></div>`;
  const pays = PAYMENTS.map(p => `
      <button type="button" class="pay" role="radio" aria-checked="${B.pay === p.id}" data-pay="${p.id}">
        <span class="pay__ic">${icon(p.ic)}</span>
        <span class="pay__t"><b>${esc(L(p)[0])}</b><small>${esc(L(p)[1])}</small></span>
        <span class="radio"></span>
      </button>`).join('');
  return `<dl class="sum">
      ${row(u.rTx, esc(L(svc(B.service))[0]), 0)}
      ${row(u.rDate, `${esc(fmtDate(B.date))} · <span dir="auto">${esc(fmtTime(B.time))}</span>`, 1)}
      ${row(u.rName, `${esc(B.name.trim())} · <span dir="ltr">${esc(B.cc + ' ' + phoneDigits())}</span>`, 2)}
    </dl>
    <span class="bk__lbl">${u.payT}</span>
    <div class="pays" role="radiogroup" aria-label="${esc(u.payT)}">${pays}</div>
    <div class="due"><span>${u.due}</span><b>${B.service === 'consult' ? u.free : u.dueLater}</b></div>
    <p class="sum__note">${icon('i-spark')}<span>${u.payNote}</span></p>`;
}

function viewDone() {
  const u = t();
  const r = (k, v) => `<div class="sum__row sum__row--2"><dt>${k}</dt><dd>${v}</dd></div>`;
  return `<div class="done">
      <div class="done__ic">${icon('i-check')}</div>
      <h3>${u.doneT}</h3>
      <p>${esc(u.doneP(fmtDate(B.date), fmtTime(B.time)))}</p>
      <span class="done__ref"><span>${u.ref}</span><b dir="ltr">${esc(B.ref)}</b></span>
      <dl class="sum done__sum">
        ${r(u.rTx, esc(L(svc(B.service))[0]))}
        ${r(u.rDate, `${esc(fmtDate(B.date))} · <span dir="auto">${esc(fmtTime(B.time))}</span>`)}
        ${r(u.rName, esc(B.name.trim()))}
        ${r(u.rPay, esc(L(pay(B.pay))[0]))}
      </dl>
      <div class="done__acts">
        <button type="button" class="btn btn--ghost btn--sm" data-ics>${icon('i-cal')}<span>${u.cal}</span></button>
      </div>
    </div>`;
}

function message() {
  const u = t(), dig = phoneDigits();
  const lines = [u.msgHi, '',
    `• ${u.rTx}: ${L(svc(B.service))[0]}`,
    `• ${u.rDate}: ${fmtDate(B.date)}`,
    `• ${u.rTime}: ${fmtTime(B.time)}`,
    `• ${u.rName}: ${B.name.trim()}`,
    `• ${u.rPhone}: ${B.cc}${dig}`,
    `• ${u.msgFirst}: ${B.first === 'yes' ? u.yes : u.no}`,
    `• ${u.msgReach}: ${B.reach === 'wa' ? u.wa : u.call}`,
    `• ${u.rPay}: ${L(pay(B.pay))[0]}`];
  if (B.notes.trim()) lines.push(`• ${u.msgNotes}: ${B.notes.trim()}`);
  lines.push('', `${u.msgRef}: ${B.ref}`);
  return lines.join('\n');
}
function makeRef() {
  const d = B.date.replace(/-/g, '').slice(2);
  return `MB-${d}-${Math.floor(100 + Math.random() * 900)}`;
}
// Prototype: confirms on the page only. Nothing is sent and nothing opens.
let booking = false;
function bookNow() {
  if (booking) return;
  booking = true;
  B.ref = makeRef();
  store.set('mira.contact', JSON.stringify({ name: B.name.trim(), cc: B.cc, phone: B.phone }));
  bkNext.classList.add('is-loading'); bkNext.setAttribute('aria-busy', 'true');
  bkNext.innerHTML = `<span class="spin" aria-hidden="true"></span><span>${t().bookNow}</span>`;
  setTimeout(() => {
    booking = false; bkNext.classList.remove('is-loading'); bkNext.removeAttribute('aria-busy');
    if (bk.hidden) return;
    B.step = 4; renderBooking();
  }, reduced ? 0 : 900);
}
function downloadICS() {
  const [y, m, d] = B.date.split('-'), st = B.time.replace(':', '') + '00';
  const endMin = toMin(B.time) + CLINIC.hours.slotMinutes;
  const en = `${pad(Math.floor(endMin / 60))}${pad(endMin % 60)}00`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const escI = s => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, m => '\\' + m);
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mira Beauty Clinic//Booking//EN', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
    `UID:${B.ref}@mirabeautyclinic`, `DTSTAMP:${stamp}`, `DTSTART:${y}${m}${d}T${st}`, `DTEND:${y}${m}${d}T${en}`,
    `SUMMARY:${escI(t().calT + ' — ' + L(svc(B.service))[0])}`, `DESCRIPTION:${escI(message())}`,
    `URL:${IG_URL}`, 'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:Mira Beauty Clinic', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  a.download = `mira-${B.ref}.ics`; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

function hint(msg) { bkHint.textContent = msg; bkHint.classList.add('err'); if (innerWidth <= 600) toast(msg); }
function next() {
  const u = t();
  if (B.step === 1 && !valid[1]()) return hint(B.date ? u.needTime : u.needDay);
  if (B.step === 2) { B.name = $('#fName').value; B.phone = $('#fPhone').value; if (!valid[2]()) { showDetailErrors(); return; } }
  if (B.step === 3) return bookNow();
  if (B.step === 4) return closeBooking();
  B.step++; B.max = Math.max(B.max, B.step); renderBooking('fwd');
}
bkNext.addEventListener('click', next);
bkBack.addEventListener('click', () => { if (B.step > 0 && B.step < 4) { if (B.step === 2) { B.name = $('#fName').value; B.phone = $('#fPhone').value; } B.step--; renderBooking('back'); } });

bk.addEventListener('click', e => {
  const s = e.target.closest('[data-svc]');
  if (s) { B.service = s.dataset.svc; $$('[data-svc]', bkBody).forEach(x => x.setAttribute('aria-checked', x === s)); bkHint.textContent = ''; return; }
  const d = e.target.closest('[data-day]');
  if (d && !d.disabled) {
    B.date = d.dataset.day;
    if (B.time && !slotsFor(B.date).some(x => x.s === B.time && x.ok)) B.time = null;
    $$('[data-day]', bkBody).forEach(x => x.setAttribute('aria-checked', x === d));
    $('#slotWrap').innerHTML = slotsHTML(); bkHint.textContent = ''; return;
  }
  const sl = e.target.closest('[data-slot]');
  if (sl && !sl.disabled) { B.time = sl.dataset.slot; $$('[data-slot]', bkBody).forEach(x => x.setAttribute('aria-checked', x === sl)); bkHint.textContent = ''; bkHint.classList.remove('err'); return; }
  const f = e.target.closest('[data-first]'); if (f) { B.first = f.dataset.first; $$('[data-first]', bkBody).forEach(x => x.setAttribute('aria-checked', x === f)); return; }
  const r = e.target.closest('[data-reach]'); if (r) { B.reach = r.dataset.reach; $$('[data-reach]', bkBody).forEach(x => x.setAttribute('aria-checked', x === r)); return; }
  const g = e.target.closest('[data-goto]');
  if (g) { if (B.step === 2) { B.name = $('#fName').value; B.phone = $('#fPhone').value; } B.step = +g.dataset.goto; renderBooking('back'); return; }
  const py = e.target.closest('[data-pay]');
  if (py) { B.pay = py.dataset.pay; $$('[data-pay]', bkBody).forEach(x => x.setAttribute('aria-checked', x === py)); return; }
  if (e.target.closest('[data-ics]')) { downloadICS(); return; }
});

/* ---------------- Init ---------------- */
$('#yr').textContent = new Date().getFullYear();
applyLang(true);
onScroll();
})();
