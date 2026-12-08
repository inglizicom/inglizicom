import re,html
css='<link rel="stylesheet" href="print.css"><style>@page{size:A5;margin:0}</style>'
def head(t,sub,en=''):
    return f'<div class="bar"><small>{en}</small><h1>{t}</h1><div style="font-size:9pt;opacity:.85">{sub}</div></div>'
def foot(a,b): return f'<div class="foot"><span>{a}</span><span class="en">{b}</span></div>'
LK_S=['Phonics 1','Phonics 2','The days of the week','The months','The seasons','Colours','The five senses','The body']
LK_L=['Greetings','Numbers, age & phone','Countries & jobs','First day at the course','Family & people','Wh-questions','Anas and Salma','The classroom','Pronouns & verbs','My house','My day & the time','The week','Food','Drinks','Transport','Places & directions','My neighbourhood','Action verbs & can','Hobbies','Health','Clothes and shopping','Phones and the internet','Weather','Work','Celebrations']
PR=['Morning Routine','At the Café','In the Kitchen','In the Bathroom','Laundry & Everyday Services','At the Restaurant','At the Supermarket','At the Bakery','At the Clothes Shop','Meeting a Friend','At the Barber / Hair Salon','At the Pharmacy','At the Clinic','At the Traditional Market','Taxis, Buses & Trains','Asking for Directions','At the Hotel','At the Bank','Phone & WhatsApp English']
def cells(items,prefix,rev=None):
    out=''
    for i,t in enumerate(items,1):
        out+=f'<div class="cell"><span class="chk"></span><b class="en">{prefix}{i:02d}</b> <span class="en" style="font-size:8pt">{html.escape(t)}</span></div>'
    return out
def study(book,minutes,weeks,units_ar,review_ar,extra_ar):
    return f'''<div class="pg a5" dir="rtl">{head(f'خريطة طريقك مع <b class="en">{book}</b>', f'{weeks} · {minutes}','YOUR STUDY MAP')}
<h2>حلقة الدرس: 4 حصص قصيرة</h2>
<table><tr><th>الحصة</th><th>ماذا تفعل</th></tr>
<tr><td><b>١ · شاهد</b></td><td>شاهد فيديو الدرس والكتاب مفتوح أمامك. اقرأ الصفحة بصوت عال.</td></tr>
<tr><td><b>٢ · اسمع</b></td><td>امسح رمز <span class="en">QR</span> في رأس الصفحة. اسمع الجملة بطيئة ثم عادية، وكرّرها 3 مرات.</td></tr>
<tr><td><b>٣ · طبّق</b></td><td>في الكتاب التفاعلي: المفردات، البطاقات ثم التمارين. حاول قبل أن ترى الجواب.</td></tr>
<tr><td><b>٤ · تكلّم</b></td><td>العب الألعاب، ثم سجّل صوتك وأنت تقرأ المحادثة أو تصف يومك.</td></tr></table>
<h2>الترتيب</h2><ul>{units_ar}</ul>
<div class="box"><b class="red">قاعدة ذهبية:</b> 20 دقيقة كل يوم أفضل من ساعتين يوم الأحد. وقل الجملة <b>بصوت عال</b> دائمًا، حتى وأنت وحدك.</div>
{foot('inglizi.com','1 / 4')}</div>
<div class="pg a5" dir="rtl">{head('كيف تستفيد أكثر','سبع عادات صغيرة تصنع الفرق','HOW TO PROFIT')}
<ul>
<li><b>الصوت قبل القراءة:</b> الأذن تسبق العين. اسمع ثم اقرأ.</li>
<li><b>الصورة قبل الترجمة:</b> انظر إلى الصورة وقل الكلمة، لا تمرّ بالعربية.</li>
<li><b>الخطأ جزء من الطريق:</b> التمرين الخاطئ يعود إليك حتى تصيب. لا تخف منه.</li>
<li><b>جملة في يومك:</b> استعمل جملة واحدة من الدرس في حياتك الحقيقية اليوم.</li>
<li><b>فيديو صغير كل أسبوع:</b> 30 ثانية تتحدث فيها، وأرسلها إلى الأكاديمية.</li>
<li><b>لا تقفز:</b> {review_ar}</li>
<li><b>العب مع العائلة:</b> {extra_ar}</li></ul>
<h2>جدولك في الأسبوع</h2>
<table><tr><th>اليوم</th><th>الحصة</th><th>المدة</th></tr>
<tr><td>الاثنين</td><td>١ · شاهد</td><td>40 د</td></tr><tr><td>الثلاثاء</td><td>٢ · اسمع</td><td>20 د</td></tr>
<tr><td>الخميس</td><td>٣ · طبّق</td><td>40 د</td></tr><tr><td>الجمعة / السبت</td><td>٤ · تكلّم (مع العائلة)</td><td>30 د</td></tr></table>
{foot('واتساب الأكاديمية: 212764189311','2 / 4')}</div>'''
def mapp(title,sub,body,note,n):
    return f'<div class="pg a5">{head(title,sub,"PROGRESS MAP")}<div class="grid grid2">{body}</div><p style="margin-top:3mm;font-size:8.5pt" dir="rtl">{note}</p>{foot("tick each box when you can say the unit without the book","%d / 4"%n)}</div>'
lk=study('LA KAART','4 حصص في الأسبوع','17 أسبوعًا تقريبًا',
 '<li><b>التمهيد (8 وحدات):</b> الأصوات، الأيام، الأشهر، الفصول، الألوان، الحواس، الجسم. أسبوعان.</li><li><b>الدروس 1 إلى 25:</b> درسان في الأسبوع.</li><li><b>مراجعة كلام بعد كل 5 دروس:</b> أعد المحادثات بلا كتاب.</li>',
 'لا تنتقل إلى الجزء التالي إن أخطأت في أكثر من 3 إجابات في المراجعة.','بطاقات اللعب مساء الجمعة: 15 دقيقة تعادل درسًا.')
lk+=mapp('خريطة التقدّم · التمهيد والدروس','<span class="en">LA KAART</span> · ضع علامة عند كل وحدة تتقنها','<div style="grid-column:1/-1;font-weight:800;color:#A3262A" class="en">STARTER</div>'+cells(LK_S,'S')+'<div style="grid-column:1/-1;font-weight:800;color:#A3262A;margin-top:1.5mm" class="en">LESSONS 1–25</div>'+cells(LK_L,'L'),'بعد كل 5 دروس: مراجعة كلام (قدّم نفسك، اسأل عن الوقت والأسعار، صف عائلتك، اطلب شيئًا في مقهى).',3)
lk+=f'''<div class="pg a5" dir="rtl">{head('مراحلك الخمس','وماذا ستقدر أن تفعل في نهاية كل مرحلة','5 PARTS')}
<table><tr><th>المرحلة</th><th>في نهايتها تستطيع</th></tr>
<tr><td><b>١ · الدروس 1–5</b></td><td>تقدّم نفسك وعائلتك، وتقول الأرقام والعمر والمهنة.</td></tr>
<tr><td><b>٢ · الدروس 6–10</b></td><td>تسأل بأدوات الاستفهام، وتصف بيتك وفصلك.</td></tr>
<tr><td><b>٣ · الدروس 11–15</b></td><td>تتحدث عن يومك والوقت والأكل والمشروبات والتنقل.</td></tr>
<tr><td><b>٤ · الدروس 16–20</b></td><td>تسأل عن الاتجاهات، وتتحدث عن هواياتك وصحتك.</td></tr>
<tr><td><b>٥ · الدروس 21–25</b></td><td>تتسوق، تستعمل الهاتف، تصف الطقس والعمل والمناسبات.</td></tr></table>
<div class="box"><b class="red">بعد المرحلة الخامسة:</b> أنت جاهز لكتاب <b class="en">PIIRMI</b>: الإنجليزية في مواقف الحياة اليومية.</div>
<h2>ملاحظاتي</h2><div style="height:70mm;border:.3mm dashed #999;background:#fff"></div>{foot('inglizi.com','4 / 4')}</div>'''
open('roadmap-lakaart.html','w',encoding='utf-8').write(f'<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">{css}</head><body>{lk}</body></html>')
pr=study('PIIRMI','4 حصص في الأسبوع','10 أسابيع تقريبًا: وحدتان في الأسبوع',
 '<li><b>19 وحدة</b> من مواقف حقيقية: البيت، التسوق، الناس والصحة، التنقل والخدمات.</li><li><b>وحدتان في الأسبوع.</b></li><li><b>مراجعة كلام بعد كل 5 وحدات:</b> اختر موقفًا وتحدث دقيقة بلا ورقة.</li>',
 'كلمات <b>PIIRMI</b> جديدة كلها: لا تتخطّ الكتاب التفاعلي.','حوّل كل وحدة إلى مشهد: واحد زبون وواحد بائع، 5 دقائق.')
pr+=mapp('خريطة التقدّم · الوحدات','<span class="en">PIIRMI</span> · ضع علامة عند كل وحدة تتقنها',cells(PR,'U'),'بعد الوحدات 5 و10 و15 و19: مراجعة كلام (دقيقة واحدة في موقف تختاره).',3)
pr+=f'''<div class="pg a5" dir="rtl">{head('أربعة عوالم','ما ستتقنه في كل عالم','4 WORLDS')}
<table><tr><th>العالم</th><th>الوحدات</th><th>ستقول</th></tr>
<tr><td><b>البيت</b></td><td>1–5</td><td>أنهض، أحضّر القهوة، أطبخ، أغسل.</td></tr>
<tr><td><b>التسوق</b></td><td>6–9</td><td>أطلب في المطعم، أسأل عن الثمن والمقاس.</td></tr>
<tr><td><b>الناس والصحة</b></td><td>10–14</td><td>ألتقي بصديق، أشرح ألمي عند الطبيب والصيدلي.</td></tr>
<tr><td><b>التنقل والخدمات</b></td><td>15–19</td><td>أسأل عن الطريق، أحجز فندقًا، أتواصل بالواتساب.</td></tr></table>
<div class="box"><b class="red">بعد كل وحدة:</b> اكتب 5 جمل عن حياتك بنفس النمط وقلها أمام المرآة أو سجّلها (حصة «اصنع جملك»).</div>
<h2>ملاحظاتي</h2><div style="height:70mm;border:.3mm dashed #999;background:#fff"></div>{foot('inglizi.com','4 / 4')}</div>'''
open('roadmap-piirmi.html','w',encoding='utf-8').write(f'<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">{css}</head><body>{pr}</body></html>')
