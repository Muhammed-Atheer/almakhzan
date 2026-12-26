/* ========== لغتان في لعبة واحدة: كل نص له مقابل، والزر يبدل كل ما على الشاشة ========== */
let LG = 0; /* 0 عربي، 1 إنجليزي */
const tl = (a, e) => (LG ? e : a),
  nE = (n, s, p) => n + ' ' + (n === 1 ? s : p || s + 's'),
  tv = (t) => (typeof t === 'function' ? t() : t);
/* اللافتات والأوراق المرسومة، وما يصيح به المسؤول. الفاصل | سطر جديد */
const CTX = {
  المخزن: 'WAREHOUSE',
  الورق: 'PAPER',
  الملابس: 'CLOTHING',
  الخضار: 'PRODUCE',
  الأخشاب: 'LUMBER',
  الزجاج: 'GLASS',
  المبرد: 'COLD',
  الإطارات: 'TIRES',
  الأجهزة: 'ELECTRONICS',
  البناء: 'CONSTRUCTION',
  الأدوية: 'PHARMACY',
  الكيماويات: 'CHEMICALS',
  الحبوب: 'GRAIN',
  الوقود: 'FUEL',
  الميناء: 'PORT',
  التدريب: 'TRAINING',
  ورق: 'Paper',
  كتب: 'Books',
  قطن: 'Cotton',
  طازج: 'Fresh',
  'قابل للكسر': 'Fragile',
  إطارات: 'Tires',
  حساس: 'Delicate',
  دهانات: 'Paint',
  دواء: 'Medicine',
  '500 كجم': '500 kg',
  '300 كجم': '300 kg',
  '80 كجم': '80 kg',
  '60 كجم': '60 kg',
  زجاج: 'Glass',
  أدوات: 'Tools',
  سمك: 'Fish',
  خضار: 'Greens',
  دواجن: 'Poultry',
  خطر: 'Danger',
  'غسل العين': 'Eyewash',
  مخرج: 'EXIT',
  'المخرج الآخر': 'Other exit',
  خوذ: 'Helmets',
  كمامات: 'Masks',
  قفازات: 'Gloves',
  نظارات: 'Goggles',
  'أرض زلقة': 'Wet floor',
  خطأ: 'Wrong',
  صح: 'Right',
  موصول: 'ON',
  مفصول: 'OFF',
  سكر: 'Sugar',
  ملح: 'Salt',
  '؟': '?',
  انتبه: 'Caution',
  'للسائق:|انتبه': 'Driver:|look out',
  'انتبه|للدرجة 3': 'Mind|step 3',
  'أطفئها بعد|الاستخدام': 'Switch off|after use',
  'ممنوع وضع|أي شيء هنا': 'Keep this|area clear',
  'ممنوع|التدخين': 'No|smoking',
  'احذر|النصل': 'Mind the|blade',
  'لا تقف|عليه': 'Do not|stand on it',
  'لا توصل|شيئا آخر': 'Do not|plug in more',
  'لا تدفعها': 'Do not push',
  'ارفع|كمك': 'Roll up|sleeves',
  'افصل|المكواة': 'Unplug|the iron',
  'لا تلمس': 'Do not touch',
  'اثن|ركبتيك': 'Bend|your knees',
  معطلة: 'Broken',
  بطاطس: 'Potatoes',
  'لا تلمس|الوصلة': 'Do not touch|the plug',
  'لا تقف|تحته': 'Do not stand|under it',
  'لا تدخل': 'Keep out',
  غاز: 'Gas',
  'غرفة الموز': 'Banana room',
  'انتبه|لأصابعك': 'Mind your|fingers',
  'اسحب من|الأعلى': 'Take from|the top',
  'لا تقترب': 'Keep back',
  'زجاج مكسور': 'Broken glass',
  فتحة: 'Hole',
  'لا تضف|شيئا': 'Do not|add more',
  ساخن: 'Hot',
  إنذار: 'Alarm',
  'لا تغلق|الباب': 'Do not shut|the door',
  'ممنوع|اللهب': 'No open|flames',
  '48 فولت': '48 volts',
  'خطر|كهرباء': 'Danger:|electricity',
  'للسائق:|اضغط البوق': 'Driver:|use the horn',
  'لا تقف|هنا': 'Do not|stand here',
  'لا تلمسه': 'Do not touch',
  'لا تقف|تحتها': 'Do not stand|under it',
  'راقب|الضغط': 'Watch the|pressure',
  'اربط|كمك': 'Button your|sleeves',
  'لا تشحنها': 'Do not charge',
  'اخرج|إذا عمل': 'Leave|if it starts',
  'لا تلمس|السلك': 'Do not touch|the wire',
  ببطء: 'Slow',
  أسمنت: 'Cement',
  'اصعد|ببطء': 'Climb|slowly',
  'انتبه|فوقك': 'Look|up',
  'أبعد|الماء': 'Keep water|away',
  جير: 'Lime',
  'انتبه|للسلك': 'Mind the|cable',
  أ: 'A',
  ب: 'B',
  'لا تضغط|الإبر': 'Do not press|the needles',
  زئبق: 'Mercury',
  'انتبه|للرقم': 'Check|the number',
  'دواء س': 'Drug X',
  'تأكد|من الممر': 'Check|the aisle',
  'لا تنظر|إليها': 'Do not|look at it',
  'افتحه|ببطء': 'Open it|slowly',
  وليد: 'Walid',
  منظف: 'Cleaner',
  'حمل|معلق': 'Hanging|load',
  'صب|ببطء': 'Pour|slowly',
  'لا تلمسها': 'Do not touch',
  حمض: 'Acid',
  كلور: 'Bleach',
  سم: 'Poison',
  'سم فئران': 'Rat poison',
  'لا تفتحها': 'Do not open',
  'انتبه|لقدمك': 'Watch|your step',
  'لا تمش|على القمح': 'Do not walk|on the wheat',
  قمح: 'Wheat',
  'خذ من|الأعلى': 'Take from|the top',
  'تمسك|جيدا': 'Hold on|tight',
  'شد|الفرامل': 'Set|the brake',
  'انتبه من|الرعد': 'Beware of|lightning',
  إيقاف: 'STOP',
  'رحلة الصيف': 'Summer trip',
  'سجل اسمك': 'Sign up here',
  ماء: 'Water',
  وقود: 'Fuel',
  رغوة: 'Foam',
  بطانية: 'Blanket',
  'لا تدخل|وحدك': 'Do not enter|alone',
  'تأكد من|الخرطوم': 'Check|the hose',
  'اشرب|ماء': 'Drink|water',
  'انظر إلى|أعلى': 'Look|up',
  '12 طن': '12 tons',
  'انتبه|للحبل': 'Mind|the rope',
  للفحص: 'To check',
  'انتبه|وقت الريح': 'Careful|in the wind',
  فارغة: 'Empty',
  مبردة: 'Chilled',
  'انتبه|للماء': 'Mind|the water',
  'انتبه!': 'Look out!',
  'انتبهي!': 'Look out!',
  'من الباب الكبير!': 'Use the big door!',
  'اخرجي!': 'Get out!',
  'اخرج!': 'Get out!',
  'ابتعدي!': 'Get back!',
  'ابتعد!': 'Get back!',
  'انزلي!': 'Come down!',
  'انزل!': 'Come down!',
  'اتركيه!': 'Drop it!',
  'اتركه!': 'Drop it!',
  'انحن!': 'Duck!',
  'الباب!': 'The door!',
  'توقف!': 'Stop!',
  'اقرأ الرقم!': 'Read the number!',
  'ابعدي وجهك!': 'Face away!',
  'ادفعها!': 'Push it!',
  'لا تشرب!': 'Do not drink!',
  'القط!': 'The cat!',
  'خلف الملصق!': 'Behind the poster!',
  'لا ترش الماء!': 'No water!',
  'لا تدخل!': 'Do not go in!',
  'اجلس في الظل!': 'Sit in the shade!',
  'أبعدي يدك!': 'Move your hand!',
};
const dic = (t) => (LG && CTX[t] !== undefined ? CTX[t] : t);
/* نصوص البيانات: [المكان، الاسم، العربي، الإنجليزي] */
const REG = [],
  reg = (o, k, e) => {
    REG.push([o, k, o[k], e]);
  };
/* كل مستوى في كتلة: سطر لكل خطر، وآخر سطر للأشياء السليمة */
const enL = (id, s) => {
  const q = STG[id];
  for (const l of s.trim().split('\n')) {
    const a = l.split('|').map((v) => v.trim()),
      i = a.shift();
    if (i === 'FINE') {
      q.fine.forEach((f, j) => reg(f, 't', a[j]));
      continue;
    }
    const d = q.haz[i];
    ['t', 'cue', 'safe', 'near'].forEach((k, j) => reg(d, k, a[j]));
    d.fix.forEach((f, j) => reg(f, 0, a[4 + j]));
    d.out.forEach((v, j) => reg(d.out, j, a[7 + j]));
    for (const w of a.slice(11)) {
      const m = w.indexOf(':');
      reg(d.wk, w.slice(0, m), w.slice(m + 1).trim());
    }
  }
};
/* الشاشة الظاهرة تعرف كيف تعيد كتابة نفسها */
let UIR = null,
  DN = 1;
const pillQ = () => {
    const r = $('#rep');
    $('#lgc').classList.toggle('sc', !!r && !r.classList.contains('out') && r.scrollTop > 8);
  },
  view = (f) => {
    UIR = f;
    f();
    pillQ();
  };
document.addEventListener(
  'scroll',
  (e) => {
    if (e.target.id === 'rep') pillQ();
  },
  true,
);
const LKEY = 'makhzan.lang';
function setLang(v, quiet) {
  LG = v ? 1 : 0;
  for (const [o, k, a, e] of REG) o[k] = LG && e !== undefined ? e : a;
  const h = document.documentElement;
  h.lang = LG ? 'en' : 'ar';
  h.dir = LG ? 'ltr' : 'rtl';
  document.title = tl('المخزن', 'The Warehouse');
  chromeUI();
  if (quiet) return;
  try {
    localStorage.setItem(LKEY, LG ? 'en' : 'ar');
  } catch (e) {}
  if (ST) paintWall();
  topUI();
  if (UIR) UIR(1);
  ui.classList.remove('in');
  capUI();
  if (bub.m) {
    $('#say').textContent = tv(bub.t);
    bubTick(0);
  }
  if (HN.t) {
    if (HN.up) {
      hintK = null;
      hint();
    } else hint(HN.t, HN.up);
  }
  document.querySelectorAll('.toast,.shout').forEach((e) => e.remove());
  if (BK.on) bookUI(1);
  if (FN.scr.length) {
    if (mode === 'final') {
      FN.q = [...FN.scr];
      FN.qt = 0;
    } else FN.old = 1;
  }
}
/* أزرار اللغة والمساعدة والصوت */
function chromeUI() {
  for (const b of document.querySelectorAll('.lgb')) {
    b.textContent = b.id === 'lgt' ? tl('EN', 'ع') : tl('English', 'العربية');
    b.setAttribute('aria-label', tl('Switch to English', 'التبديل إلى العربية'));
    b.lang = LG ? 'ar' : 'en';
  }
  $('#hlp').setAttribute('aria-label', tl('كيف تلعب، ودفتر السلامة', 'How to play, and your safety notebook'));
  $('#hlp').textContent = tl('؟', '?');
  $('#mute').setAttribute('aria-label', tl('كتم الصوت', 'Mute'));
}
const lvT = (n) => tl(`المستوى <b>${n}</b>`, `Level <b>${n}</b>`);
/* عنوان الشريط العلوي حسب المكان */
function topUI() {
  const d = $('#dy'),
    k = $('#clk'),
    ttl = (t) => {
      k.className = 'ttl';
      k.textContent = t;
    };
  world.classList.toggle('vis', mode === 'visit' || !!RP);
  if (mode === 'shop') {
    d.innerHTML = '';
    ttl(tl('خزانة الزي', 'Locker room'));
  } else if (mode === 'final') {
    d.innerHTML = '';
    ttl(tl('غرفة المراقبة', 'Control room'));
  } else if (mode === 'visit' || RP) {
    d.innerHTML = lvT(FN.cur ? FN.cur.n : LVL);
    ttl(STAGES[(FN.cur ? FN.cur.n : LVL) - 1].n);
  } else if (mode === 'brief') {
    d.innerHTML = lvT(DN);
    ttl(tl('تعليمات السلامة', 'Safety briefing'));
  } else {
    d.innerHTML = TR ? `<b>${tl('تدريب', 'Training')}</b>` : lvT(DN);
    if (k.classList.contains('ttl')) {
      k.className = '';
      k.textContent = '';
    }
  }
}
