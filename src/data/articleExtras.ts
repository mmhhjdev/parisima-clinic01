import type { Lang } from '../i18n/config';

// بخش‌های تکمیلی مقالات: به انتهای متن اصلی هر مقاله (در هر زبان) اضافه می‌شوند.
export const ARTICLE_EXTRAS: Record<Lang, Record<string, string>> = {
  fa: {
    'open-pores-treatment-methods': `### نقش نوع پوست در انتخاب درمان
پوست چرب معمولاً منافذ بازتری دارد و بیشتر در معرض جوش و سیاه‌سر قرار می‌گیرد، در حالی که پوست خشک‌تر بیشتر دچار ناهمواری ناشی از کاهش کلاژن می‌شود. بنابراین پیش از انتخاب روش درمان، شناخت نوع پوست و علت اصلی اتساع منافذ ضروری است. درمان‌های ترکیبی معمولاً نتایج پایدارتری دارند، برای مثال تنظیم چربی پوست در کنار افزایش کلاژن.

### مراقبت خانگی برای حفظ نتیجه
استفاده روزانه از ضدآفتاب با SPF مناسب مهم‌ترین عامل حفظ نتیجه است، چون آفتاب باعث تخریب کلاژن و بزرگ‌تر شدن منافذ می‌شود. شوینده ملایم با pH متعادل، استفاده از محصولات حاوی ریتینوئید یا نیاسین‌آمید طبق نظر متخصص، و پرهیز از فشردن منافذ در خانه از دیگر توصیه‌هاست.`,
    'who-is-a-candidate-for-hair-transplant': `### نقش معاینه و آزمایش‌ها
پیش از عمل، پزشک وضعیت پوست سر، تراکم موهای منطقه دهنده و الگوی ریزش را بررسی می‌کند. در صورت نیاز آزمایش‌هایی مانند بررسی کم‌خونی، ویتامین D، هورمون‌ها و کارکرد تیروئید درخواست می‌شود. این ارزیابی به تعیین زمان مناسب عمل و پیش‌بینی نتیجه کمک می‌کند.

### آیا سن مهم است؟
زراعت مو معمولاً پس از ثبات ریزش انجام می‌شود. برای افراد جوان که ریزش هنوز در حال پیشرفت است، تصمیم‌گیری محتاطانه‌تری لازم است تا گزینه‌های درمانی در آینده حفظ شوند. بهترین زمان را پزشک بر اساس وضعیت فعلی و سرعت ریزش تعیین می‌کند.`,
  },
  ar: {
    'hair-transplant-aftercare-guide': `### ماذا تتوقعين في الأسبوع الأول؟
خلال 48 ساعة الأولى قد يظهر بعض التورم حول الجبهة والعينين، وهو طبيعي ويزول تدريجياً. يجب تجنب لمس منطقة الزراعة أو حكها، وقد تظهر قشور دقيقة بعد اليوم الثالث، فأزيليها بلطف بالشامبو الموصى به دون انتزاعها.

### العودة إلى الحياة اليومية والنتيجة النهائية
بعد أسبوعين يمكن العودة لمعظم الأنشطة، مع تجنب القبعات الضيقة والتعرض الطويل للشمس لعدة أشهر. تبدأ الشعيرات الجديدة بالنمو عادة بعد 3 إلى 4 أشهر، وتظهر النتيجة الكاملة خلال 9 إلى 12 شهراً، لذلك فالصبر والمتابعة الدورية جزء أساسي من النجاح.`,
    'open-pores-treatment-methods': `### دور نوع البشرة في اختيار العلاج
البشرة الدهنية غالباً ما تكون مساماتها أوسع وأكثر عرضة للحبوب والرؤوس السوداء، بينما تظهر على البشرة الجافة تضاريس ناتجة عن نقص الكولاجين. لذلك يبدأ العلاج الناجح بتحديد نوع البشرة والسبب الرئيسي لاتساع المسام.

### العناية المنزلية للحفاظ على النتيجة
الواقي الشمسي اليومي من أهم عوامل الحفاظ على النتيجة، لأن أشعة الشمس تدمر الكولاجين وتوسع المسام. استخدمي منظفاً لطيفاً متوازن الحموضة، وتجنبي عصر المسام في المنزل، واتبعي توصيات الطبيب بشأن المنتجات الفعالة.`,
    'hifu-facial-lifting-guide': `### خطوات الجلسة
يوضع جل خاص على البشرة ثم يتحرك الجهاز بدقة على الطبقات المستهدفة. يشعر معظم المراجعين بدفء خفيف، ويمكن استخدام تخدير موضعي عند الحاجة. تستغرق الجلسة نحو 45 إلى 60 دقيقة، ويمكن العودة للنشاط اليومي فوراً.

### التوقعات والجمع مع علاجات أخرى
تظهر النتيجة تدريجياً وتبلغ ذروتها بعد 2 إلى 3 أشهر. قد تحتاج الحالات الأشد ترهلاً إلى أكثر من جلسة، ويمكن دمج الهايفو مع البوتوكس أو الفيلر وفق خطة يحددها الطبيب.`,
    'who-is-a-candidate-for-hair-transplant': `### دور الفحص والتحاليل
يفحص الطبيب قبل العملية حالة فروة الرأس وكثافة الشعر في منطقة المانح ونمط التساقط، وقد يطلب تحاليل لفحص فقر الدم وفيتامين D والهرمونات ووظيفة الغدة الدرقية. يساعد ذلك على تحديد التوقيت المناسب وتوقع النتيجة.

### هل العمر عامل مهم؟
تُجرى الزراعة عادة بعد استقرار التساقط. أما الشباب الذين لا يزال تساقطهم في تطور، فيحتاجون تقييماً أكثر حذراً حتى تبقى خيارات العلاج متاحة مستقبلاً. ويحدد الطبيب الوقت المناسب بناءً على الحالة الحالية وسرعة التساقط.`,
    'adult-acne-causes-and-treatment': `### النظام الغذائي وحب الشباب
أظهرت بعض الدراسات أن الإكثار من السكريات البسيطة ومنتجات الألبان الدسمة قد يرتبط بزيادة الحبوب لدى بعض الأشخاص، وإن كان التأثير يختلف من شخص لآخر. تقليل السكريات وزيادة الخضروات والبروتينات الصحية قد يساعد، لكنه لا يغني عن العلاج الطبي.

### مدة العلاج والصبر
يحتاج العلاج عادة من 6 إلى 8 أسابيع لتظهر النتيجة، ويلزم الاستمرار بجلسات صيانة لمنع العودة. إيقاف الأدوية مبكراً من أكثر أسباب عودة الحبوب، لذلك التزمي بالخطة التي يحددها الطبيب.`,
  },
  en: {
    'hair-transplant-aftercare-guide': `### What to expect in the first week
Mild swelling around the forehead and eyes is common during the first 48 hours and fades within days. Avoid touching or scratching the treated area. Fine crusts may form after day three; gently remove them with the recommended shampoo rather than picking at them.

### Returning to normal life and final results
Most daily activities can resume after about two weeks, while tight hats and long sun exposure should be limited for several months. New hair usually starts to grow three to four months after surgery, and the full result typically appears between nine and twelve months. Patience and follow-up visits are key to success.`,
    'open-pores-treatment-methods': `### Why skin type matters
Oily skin tends to have larger, more visible pores and is prone to blackheads, while dry or mature skin often shows texture changes caused by collagen loss. Identifying your skin type and the main cause of enlarged pores is the first step to effective treatment.

### Home care that protects your results
Daily sunscreen is essential because UV exposure breaks down collagen and makes pores look larger. Use a gentle pH-balanced cleanser, follow your doctor’s advice on active ingredients, and avoid squeezing pores at home.`,
    'hifu-facial-lifting-guide': `### What happens during a session
A special gel is applied and the device moves carefully across the targeted layers. Most patients feel mild warmth, and local anesthetic can be used if needed. A session usually takes 45 to 60 minutes, and you can return to daily activities right away.

### Expectations and combining treatments
Results develop gradually and usually peak around two to three months after treatment. Patients with more advanced laxity may need more than one session. HIFU can be combined with Botox or filler in a plan designed by your doctor.`,
    'who-is-a-candidate-for-hair-transplant': `### The role of examination and blood tests
Before surgery, your doctor assesses scalp condition, donor-area density and the pattern of hair loss. Blood tests may be requested to check for anemia, vitamin D levels, hormones and thyroid function. This evaluation helps determine the right timing and predicts the likely outcome.

### Does age matter?
Transplantation is usually performed once hair loss has stabilized. Younger patients whose loss is still progressing need a more cautious plan so that future treatment options remain available. Your doctor will recommend timing based on your current status and the speed of hair loss.`,
    'adult-acne-causes-and-treatment': `### Diet and adult acne
Some studies link high intake of refined sugars and full-fat dairy with more breakouts in certain people, although the effect varies. Reducing sugar and increasing vegetables and healthy proteins may help, but diet does not replace medical treatment.

### Treatment duration and patience
Acne treatment usually needs six to eight weeks before results appear, and maintenance is often needed after clearing to prevent recurrence. Stopping medication early is a common cause of relapse, so follow your doctor’s plan closely.`,
  },
};
