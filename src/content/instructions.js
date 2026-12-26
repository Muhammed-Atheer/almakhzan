/* ========== تعليمات السلامة: 34 تعليمة. كل مستوى يعلم الجديد، ويعود إلى ما قبله ========== */
/* [التعليمة، سببها أو طريقتها] */
const RUL = {
  first: ['أزل الخطر نفسه', 'إن لم تقدر، فأبعد الناس عنه. والورقة وحدها لا تحمي أحدا.'],
  way: ['أبق الممر والمخرج خاليين', 'من يحمل صندوقا لا يرى قدميه.'],
  above: ['أنزل ما فوق الرؤوس', 'وما لا تقدر أن تنزله، أغلق المكان تحته.'],
  heat: ['أبعد الحرارة عما يحترق', 'جهاز ساخن بجوار كرتون يكفي ليبدأ حريق.'],
  guard: ['احجب ما يقطع أو يدور أو يحرق', 'الغطاء يحمي اليد، حتى لو سها صاحبها.'],
  climb: ['لا تصعد إلا على سلم ثابت', 'الكرسي والصندوق والعجلات ليست سلالم.'],
  steady: ['ثبت ما يميل أو يتدحرج', 'لا ينتظر من يدفعه. هزة صغيرة تكفي.'],
  lift: ['لا تحمل الثقيل وحدك', 'قسمه، أو ضعه على عربة، أو ناد زميلا.'],
  see: ['لا تتحرك وأنت لا ترى الطريق', 'أزل ما يحجب النظر أولا، ثم تحرك.'],
  water: ['أبعد الماء عن الكهرباء', 'قدم واحدة في الماء تكفي لتصل الكهرباء إلى الجسم.'],
  air: ['جدد الهواء قبل أن تدخل', 'غاز بلا لون ولا رائحة قد يسقطك في دقيقة.'],
  edge: ['ضع سورا لكل حافة وفتحة', 'من يمشي إلى الخلف، أو ينظر إلى هاتفه، لا يراها.'],
  ppe: ['معدات الوقاية آخر حل', 'الخوذة تخفف الضربة، ولا تمنع ما سيقع.'],
  tense: ['أرخ المشدود قبل أن تقطعه', 'الحبل والشريط المشدودان يرتدان مثل السوط.'],
  load: ['لا تزد على ما يحمله الرف', 'الوزن الأقصى مكتوب عليه. وانحناؤه آخر تحذير.'],
  mark: ['ضع علامة على ما لا يرى', 'المسرع لا يرى زجاجا نظيفا، ولا درجة بلون الأرض.'],
  out: ['اعرف كيف تخرج قبل أن تدخل', 'جرب المقبض من الداخل، ثم أغلق الباب.'],
  spark: ['أبعد الشرارة عن الغاز والغبار', 'المفتاح والشاحن والمحرك، كلها تخرج شرارة.'],
  press: ['أخرج الضغط قبل أن تفتح', 'الهواء والبخار المحبوسان ينفجران بلا نار.'],
  prop: ['اسند المرفوع قبل أن تدخل تحته', 'الرافعة قد تنزل وحدها. الحامل لا ينزل.'],
  power: ['افصل الكهرباء قبل أن تلمس', 'والسلك التالف يستبدل، ولا يلف بشريط.'],
  alarm: ['لا تفصل إنذارا ولا تخفه', 'وقت الخطر لا يبقى وقت للبحث عن الزر.'],
  dust: ['لا تتنفس الغبار', 'غطه من مصدره أو اشفطه. ولا تكنسه وهو جاف.'],
  apart: ['أبعد المواد التي تتفاعل', 'كل مادة في مكانها، وبينها حاجز.'],
  spill: ['نظف المسكوب بالأداة الصحيحة', 'امتصه أولا، ثم اجمعه في وعاء محكم.'],
  label: ['اقرأ الاسم والرقم قبل أن تستعمل', 'ولا تستعمل عبوة بلا اسم، مهما بدت مألوفة.'],
  wash: ['اعرف أقرب ماء قبل أن تلمس الحمض', 'اغسل في أول 10 ثوان. فلا تترك شيئا في الطريق إليه.'],
  ground: ['صل المعدن بالأرض', 'السلك ينقل الشرارة والصاعقة بعيدا عنك.'],
  sink: ['لا تقف على حبوب تتحرك', 'تسحبك إلى أسفل قبل أن يصل إليك زميلك.'],
  tie: ['اربط حزامك في الأماكن العالية', 'اليد تتعب وتنزلق. والحزام لا يتعب.'],
  ext: ['لكل نار طفاية تناسبها', 'الماء للخشب والورق. والرغوة للزيت والوقود.'],
  link: ['افصل كل وصلة قبل أن تتحرك', 'خرطوم واحد منسي يكفي ليسكب الخزان.'],
  sun: ['اشرب واسترح قبل أن تتعب', 'في الحر: ماء كل ربع ساعة، وظل كل ساعة.'],
  hand: ['لا تدخل يدك حيث لا ترى', 'افتح المكان من بعيد وأضئه أولا.'],
};
/* الجديد في كل مستوى */
const NEWR = [
  [],
  ['first', 'way', 'above', 'heat'],
  ['guard', 'climb', 'steady'],
  ['lift', 'see'],
  ['water', 'air'],
  ['edge', 'ppe'],
  ['tense', 'load', 'mark'],
  ['out', 'spark'],
  ['press', 'prop'],
  ['power', 'alarm'],
  ['dust', 'apart'],
  ['spill', 'label'],
  ['wash', 'ground'],
  ['sink', 'tie'],
  ['ext', 'link'],
  ['sun', 'hand'],
];
/* أي تعليمة يطبقها اللاعب على كل خطر */
const RUO = {};
{
  const Q = {
    first: 'ladder wetf',
    way: 'corner drum cable exit plank plastic jack peel nailb board ice creeper floorp',
    above: 'box forks bulb rail hook suction icicle screen ledge acid hoist hang hamr',
    heat: 'heater butt strip iron dustw rag bat weld teaf',
    guard: 'cutter roller needle knife saw binb kiln grind conv rebar sharps uv auger',
    climb: 'stool rolls scaf',
    steady: 'reel tower mirror melon logs pane tyrew pipes rocket sacks dockt cargo locks',
    lift: 'bale turnb washer',
    see: 'cartb fogc robot mob',
    water: 'tap panel reefer',
    air: 'gasb amm fumes wetg tankin',
    edge: 'mezz hole trench slipw',
    ppe: 'glue',
    tense: 'strapc moor',
    load: 'shelf ibct',
    mark: 'gdoor',
    out: 'lockin',
    spark: 'batt dustl',
    press: 'airg pump steam vent',
    prop: 'carl',
    power: 'mouse ladr tip',
    alarm: 'gasx stopb',
    dust: 'cem',
    apart: 'lime mixg',
    spill: 'merc spill',
    label: 'twins bottle ratp',
    wash: 'eyew',
    ground: 'earth rod',
    sink: 'pit',
    tie: 'silad',
    ext: 'exw',
    link: 'hosec',
    sun: 'sun',
    hand: 'snake',
  };
  for (const r in Q) for (const i of Q[r].split(' ')) RUO[i] = r;
}
const lvRule = (r) => NEWR.findIndex((L) => L.includes(r));
/* ما يعود إليه المستوى من تعليمات سابقة */
const oldRules = (n) =>
  [...new Set(Object.keys(hazOf(n)).map((i) => RUO[i]))].filter((r) => lvRule(r) < n).sort((a, b) => lvRule(a) - lvRule(b));
/* التعليمات التي مر بها اللاعب حتى الآن */
const known = () => {
  const on = LVL === U.day && ['brief', 'intro', 'night', 'dawn', 'day', 'end'].includes(mode) && !$('#rep'),
    n = Math.min(MAXL, on ? U.day : U.day - 1);
  return NEWR.slice(0, n + 1).flat();
};
/* كيف طبق التعليمات: من سجل مستوى واحد أو من السجل كله. e: [الخطر، النتيجة، الحل] */
function ruleRes(logs) {
  const R = {};
  for (const l of logs) {
    const H = hazOf(l.d);
    for (const [i, k, f] of l.e) {
      const r = RUO[i],
        d = H[i];
      if (!r || !d) continue;
      const q = (R[r] = R[r] || { r, n: 0, ok: 0, bad: [] });
      q.n++;
      if (f >= 0 && d.fix[f] && d.fix[f][2] >= 2) q.ok++;
      else q.bad.push({ d: l.d, i, t: d.t, k });
    }
  }
  return R;
}
