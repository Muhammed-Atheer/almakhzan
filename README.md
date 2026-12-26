<div dir="rtl">

# المخزن

[![غلاف لعبة المخزن](share.jpg)](https://muhammed-atheer.github.io/almakhzan/)

لعبة تدرب العاملين في المخازن على رؤية الخطر قبل أن يصيب أحدا. تمشي ليلا بكشاف في مخزن مظلم، وتختار حلا لكل خطر تجده، ثم تدخل الوردية وترى أثر ما اخترته على العمال.

**العب بالعربية:** <https://muhammed-atheer.github.io/almakhzan/>

</div>

**Play in English:** <https://muhammed-atheer.github.io/almakhzan/?lang=en> ([about the game](#the-warehouse))

<div dir="rtl">

تعمل من المتصفح على الهاتف والحاسوب، بلا حساب ولا تنزيل. وزر واحد يبدل اللغة في أي لحظة، حتى وأنت تلعب.

![تعليمات السلامة قبل المستوى، ثم جولة الليل، ثم تحذير عامل في الوردية](play-ar.jpg)

## كيف تلعب

1. **التعليمات:** قبل كل مستوى ترى التعليمات الجديدة، كل واحدة مرة خطأ ومرة صحيحة.
2. **الليل:** تفحص المخزن بالكشاف. ولكل خطر 3 حلول: الأقوى يزيله ويأخذ وقتا أطول، والأضعف يحذر منه فقط.
3. **الصباح:** يدخل العمال. إذا اقترب أحدهم من خطر لم تصلحه، فحذره قبل أن يصل إليه.
4. **التقرير:** ما حدث عند كل خطر، والتعليمات التي طبقتها. وكل حادث يأخذ من وقت المستوى التالي.

المخازن 15، وكل واحد أصعب من الذي قبله. وبعد الأخير تدخل غرفة مراقبة فيها شاشة لكل مخزن. اختر أي خطأ لتراه كما وقع، ثم ترى المشهد نفسه مع الحل الأقوى.

![غرفة المراقبة: 15 شاشة، وعلى كل واحدة عدد الأخطاء](room.jpg)

## قرارات التصميم

| القرار | لماذا |
|---|---|
| لا تقول اللعبة ليلا إن الحل ضعيف | يكتشف اللاعب ذلك صباحا، حين يضطر إلى الصراخ بدلا منه |
| الحلول مرتبة كما في الواقع: إزالة الخطر، ثم عزله، ثم التحذير منه | ليسأل أولا: هل أستطيع أن أزيله من مصدره؟ |
| الوقت لا يكفي لأقوى حل في كل مكان | ليرتب الأخطار بنفسه، ولا يحفظ إجابة |
| التعليمات تعود في مخازن تالية، والنوع الذي أخطأ فيه أمس يظهر أكثر | ليتذكرها بعد مدة، وفي مكان مختلف |
| الخبرة تقيس قراراته، والمكافأة تقيس نتيجة الوردية | قد يقرر جيدا ويقع حادث، وقد يخطئ ويمر اليوم بسلام |

في اللعبة 119 خطرا و34 تعليمة سلامة. وهي للتدريب والتوعية، ولا تغني عن إجراءات السلامة المعتمدة في مكان العمل.

**لتراجعها بسرعة:** خمس ضغطات سريعة على صورة الغلاف تفتح أي مستوى، أو غرفة المراقبة بأخطاء جاهزة، ولا تمس تقدمك المحفوظ.

## الملفات

| المجلد | ما فيه |
|---|---|
| `src/content` | الأخطار وحلولها ونتائجها، وتعليمات السلامة، والنصوص الإنجليزية |
| `src/engine` | القواعد، والتحكم، والصوت، وتبديل اللغة، ومشاهد الحوادث |
| `src/screens` | التدريب، والتعليمات، والليل، والصباح، وخزانة الزي، وغرفة المراقبة |
| `src/art` | رسم الأشخاص، والمخازن، والضوء، ومشاهد التعليمات |

اللعبة بلا مكتبات، والرسم والصوت كلهما من الكود. لتجربها على جهازك، نزل الملفات وافتح `index.html`. وإذا عدلت شيئا في `src`، فالأمر `python3 build.py` يجمع الصفحة من جديد.

الخطوط: Changa وRubik، برخصة [SIL Open Font License 1.1](https://openfontlicense.org)، ونصوصها في مجلد `fonts`.

تصميم: **محمد أيمن**

</div>

---

## The Warehouse

A game that trains warehouse workers to spot a hazard before it hurts someone. You walk a dark warehouse at night with a flashlight, choose a fix for each hazard you find, and then watch the morning shift live with your choices.

**Play:** <https://muhammed-atheer.github.io/almakhzan/?lang=en>

It runs in the browser on phones and computers, with no account and no download. One button switches between English and Arabic at any moment, even in the middle of a round.

![Searching with a flashlight, warning a worker, and the control room at the end](play-en.jpg)

### How it plays

1. **Instructions:** before each level you see the new safety rules, each one done wrong and then done right.
2. **Night:** you inspect the warehouse. Every hazard has 3 fixes. The strongest removes it and takes longer, and the weakest only warns about it.
3. **Morning:** the workers come in. When someone gets close to a hazard you left behind, warn them in time.
4. **Report:** what happened at each hazard, and which rules you applied. Every accident takes time from your next round.

There are 15 warehouses, each one harder than the last. After the final one you enter a control room with a screen for every warehouse, where you can replay any mistake and then see the same scene with the strongest fix.

### Design decisions

| Decision | Why |
|---|---|
| The game never says at night that a fix is weak | Players find out in the morning, when they have to shout instead |
| Fixes follow the real order: remove the hazard, then isolate it, then warn about it | So the first question becomes: can I remove it at the source? |
| There is never enough time for the strongest fix everywhere | Players have to set priorities, not memorize an answer |
| Rules return in later warehouses, and the hazard type you missed yesterday shows up more often | Recall works better after a gap and in a different place |
| Experience measures decisions, and the bonus measures how the shift went | A good decision can still end in an accident, and a bad one can get lucky |

The game holds 119 hazards and 34 safety rules. It is for training and awareness, and it does not replace the safety procedures of your workplace.

**To review it quickly:** tap the cover picture five times to open any level, or the control room with sample mistakes. Your saved progress stays as it is.

Designed by **Muhammed Ayman**
