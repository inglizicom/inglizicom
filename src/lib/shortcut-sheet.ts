/**
 * English Shortcut's day sheets: the PDF a student downloads at the end of a day, with everything of that lesson:
 * its words (8, then 10, then 12) with the book's drawings, its five expressions, the whole conversation and the
 * student's speech of the day, written out with their own name and city. One A4 page when it fits; a longer lesson
 * moves its conversation and speech to a second page. After day 30 the whole notebook is one file: a cover, every
 * day's pages and an A–Z index of the words with the days they came in. Drawn in the books' look so the sheets sit next
 * to LA KAART: paper ground, a saffron band with a navy DAY block and a QR code back to the day in the app, square
 * white cards with the book's drawings, Bricolage for English and Alexandria at 80% ("Kaart Arabic") for Arabic.
 *
 * Pure: it only builds HTML. `/api/shortcut/sheet` prints it with headless Chrome. The script at the end turns every
 * drawing into a JPEG at print size (which keeps a day's file small), moves the last blocks of a day that runs much
 * longer than A4 to its second page (`split`), shrinks what is still a little too long (`fit`) and then sets
 * `window.__fit`.
 */
import { CONTENT } from '@/data/shortcut/content'
import { DAYS, TOTAL, WEEKS } from '@/data/shortcut/days'
import { speechOf, speechTopic } from '@/data/shortcut/speeches'

export const SITE = 'https://www.inglizi.com'

/** The academy's teacher, the one of the books (admin/level1-book `teacher` / `teacherAr`) and the lead character of every picture. */
export const TEACHER = { en: 'Hamza El Qasraoui', ar: 'حمزة القصراوي' }

const esc = (s: string) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
const pad = (n: number) => String(n).padStart(2, '0')

/** Every word of days 1 to `upTo`, A–Z, with the days it was taught on. */
export function wordIndex(upTo = TOTAL): { en: string; ar: string; days: number[] }[] {
  const by = new Map<string, { en: string; ar: string; days: number[] }>()
  CONTENT.slice(0, upTo).forEach((c, i) => c.words.forEach(w => {
    const k = w.en.toLowerCase()
    const e = by.get(k)
    if (e) { if (!e.days.includes(i + 1)) e.days.push(i + 1) } else by.set(k, { en: w.en, ar: w.ar, days: [i + 1] })
  }))
  return [...by.values()].sort((a, b) => a.en.localeCompare(b.en, 'en', { sensitivity: 'base' }))
}

/** Which file a request asks for: one day (1–30), or the whole notebook. */
export function parseSheet(raw: string | null): number | 'all' | null {
  if (raw === 'all') return 'all'
  const n = Number(raw)
  return Number.isInteger(n) && n >= 1 && n <= TOTAL ? n : null
}

export const sheetFileName = (which: number | 'all') => which === 'all' ? 'english-shortcut-my-30-days.pdf' : `english-shortcut-day-${pad(which)}.pdf`

const CSS = `
@font-face{font-family:'Kaart Arabic';src:url(https://fonts.gstatic.com/s/alexandria/v6/UMBXrPdDqW66y0Y2usFeaijdA4M5.woff2) format('woff2');font-weight:400 800;size-adjust:80%;unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFC}
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#F5EEE3}
body{font-family:'Bricolage Grotesque','Kaart Arabic',sans-serif;color:#0F1240;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.ar{font-family:'Kaart Arabic',sans-serif;direction:rtl;unicode-bidi:isolate}
.page{width:210mm;height:297mm;position:relative;overflow:hidden;background:#F5EEE3;break-after:page}
.page:last-child{break-after:auto}
.inner{position:absolute;top:9mm;left:11mm;right:11mm;bottom:15mm}
.band{height:66px;display:flex;align-items:stretch;gap:12px;background:#F2B705;border-bottom:3px solid #A3262A;overflow:hidden}
.blk{width:88px;flex-shrink:0;background:#0F1240;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
.blk b{font-size:10.5px;letter-spacing:.18em;color:#F2B705;font-weight:800}
.blk i{font-style:normal;font-size:28px;font-weight:800;margin-top:3px}
.mid{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center}
.series{font-size:10.5px;font-weight:800;letter-spacing:.2em;text-transform:uppercase}
.mid .ar{font-size:19px;font-weight:800;text-align:left;margin-top:2px}
.side{display:flex;flex-direction:column;align-items:flex-end;justify-content:center;white-space:nowrap}
.side b{font-size:13px;font-weight:800}.side span{font-size:11px;font-weight:700}
.qr{width:66px;flex-shrink:0;background:#fff;display:flex;align-items:center;justify-content:center}
.qr svg{width:58px;height:58px}
.title{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:14px 0 0}
.title h1{font-size:34px;font-weight:800;letter-spacing:-.02em;line-height:1.05}
.title .ar{display:block;font-size:22px;font-weight:700;color:#A3262A;text-align:left;margin-top:3px}
.plate{flex-shrink:0;min-width:230px;max-width:300px;background:#fff;border:2px solid #0F1240;border-left:8px solid #F2B705;padding:7px 12px}
.plate span{display:block;font-size:9.5px;font-weight:800;letter-spacing:.22em;color:#A3262A}
.plate b{display:block;font-size:22px;font-weight:800;line-height:1.15;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.plate i{display:block;height:24px;border-bottom:1.5px dotted #0F1240}
.plate .t2{margin-top:7px;padding-top:6px;border-top:1px solid #E2DACB}
.plate .tn{font-size:15px;margin-top:1px}.plate .tn .ar{font-size:13px;font-weight:700;color:#4F5373;margin-left:6px}
.task{font-size:13px;font-weight:600;color:#4F5373;text-align:right;margin-top:8px}
.head{display:flex;align-items:center;gap:10px;margin:16px 0 9px}
.head .n{background:#0F1240;color:#F2B705;font-size:11px;font-weight:800;padding:3px 7px;letter-spacing:.08em}
.head .t{font-size:12px;font-weight:800;letter-spacing:.2em;text-transform:uppercase}
.head .rule{flex:1;height:2px;background:#0F1240}
.head .ar{font-size:15px;font-weight:700;color:#A3262A}
.words{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.words.c5{grid-template-columns:repeat(5,1fr)}.words.c5 .card img{height:92px}.words.c5 .card .en{font-size:14.5px}
.words.c6{grid-template-columns:repeat(6,1fr);gap:6px}.words.c6 .card img{height:80px}.words.c6 .card .en{font-size:13px}.words.c6 .card .ar{font-size:12px}
.card{background:#fff;border:2px solid #0F1240;border-top:5px solid #0F1240;display:flex;flex-direction:column;align-items:center;padding:6px 6px 7px;text-align:center}
.card img{width:100%;height:108px;object-fit:contain;background:#F5EFE3}
.card .en{font-size:16px;font-weight:800;margin-top:5px;line-height:1.1}
.card .ar{font-size:14px;font-weight:600;color:#4F5373;margin-top:3px}
.exprs{background:#fff;border:2px solid #0F1240}
.ex{display:flex;align-items:center;gap:12px;padding:8px 12px;border-top:1px solid #E2DACB}
.ex:first-child{border-top:0}
.ex:nth-child(even){background:#FBF7EF}
.ex .k{width:24px;height:24px;flex-shrink:0;background:#F2B705;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center}
.ex .en{flex:1;font-size:15.5px;font-weight:700;line-height:1.25}
.ex .ar{flex:1;font-size:14px;font-weight:600;color:#4F5373;text-align:right}
.talk{background:#fff;border:2px solid #0F1240}
.scene{display:block;width:100%;aspect-ratio:5/1;object-fit:cover;border-bottom:2px solid #0F1240}
.lines{display:grid;grid-template-columns:1fr 1fr;grid-auto-flow:column;column-gap:18px;row-gap:7px;padding:10px 12px}
.line{display:flex;gap:8px}
.who{width:20px;height:20px;flex-shrink:0;color:#fff;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;margin-top:1px}
.line .en{font-size:13.5px;font-weight:700;line-height:1.25}
.line .ar{font-size:12px;font-weight:600;color:#4F5373;margin-top:1px;text-align:left}
.speech{background:#fff;border:2px solid #0F1240;border-top:5px solid #A3262A;padding:10px 14px 8px}
.sp-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px}
.sp-top b{font-size:16px;font-weight:800}.sp-top .ar{font-size:14px;font-weight:700;color:#A3262A}
.sec{background:#F2B705;color:#0F1240;font-size:11px;font-weight:800;padding:3px 8px;white-space:nowrap}
.sp{display:flex;align-items:baseline;gap:12px;padding:5px 0;border-top:1px dotted #E2DACB}
.sp .en{flex:1.2;font-size:14px;font-weight:700;line-height:1.3}.sp .ar{flex:1;font-size:12.5px;font-weight:600;color:#4F5373;text-align:right}
.notes{margin-top:14px;background:#fff;border:2px solid #0F1240;padding:8px 14px;display:flex;flex-direction:column}
.notes .nt{display:flex;justify-content:space-between;font-size:11px;font-weight:800;letter-spacing:.16em;color:#A3262A}
.notes .nt .ar{letter-spacing:0;font-size:13px}
.notes .rl{flex:1;margin-top:2px;overflow:hidden}.notes .rl i{display:block;height:30px;border-bottom:1px solid #CFC6B4}
.cont-t{font-size:18px;font-weight:800;margin:14px 0 0}.cont-t span{color:#A3262A}
.foot{position:absolute;left:11mm;right:11mm;bottom:6mm;display:flex;align-items:center;justify-content:space-between;font-size:10px;font-weight:700;color:#4F5373;border-top:1.5px solid #0F1240;padding-top:5px}
.folio{background:#0F1240;color:#F2B705;font-weight:800;font-size:12px;padding:2px 8px}
.cover{background:#0F1240;color:#fff}
.cover .inner{display:flex;flex-direction:column;justify-content:space-between;bottom:12mm}
.cover .top{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:800;letter-spacing:.3em}
.cover .big{font-size:96px;font-weight:800;line-height:.92;letter-spacing:-.04em;color:#F2B705}
.cover .sub{font-size:30px;font-weight:800;margin-top:14px}
.cover .ar{font-size:26px;font-weight:700;margin-top:10px;color:#fff;text-align:left}
.cover .name{display:inline-block;background:#F2B705;color:#0F1240;font-size:22px;font-weight:800;padding:8px 16px;margin-top:28px}
.cover .teacher{font-size:15px;font-weight:700;margin-top:16px;color:#F2B705;letter-spacing:.04em}
.cover .art{display:block;height:330px;margin:0 auto}
.stats{display:grid;grid-template-columns:repeat(4,1fr);border:2px solid #F2B705}
.stats div{padding:12px;border-left:2px solid #F2B705}.stats div:first-child{border-left:0}
.stats b{display:block;font-size:30px;font-weight:800;color:#F2B705}.stats span{font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
.index{display:grid;grid-template-columns:repeat(3,1fr);column-gap:16px;align-items:start;background:#fff;border:2px solid #0F1240;padding:10px 12px}
.ix{display:flex;align-items:baseline;gap:6px;padding:3px 0;border-bottom:1px dotted #E2DACB;font-size:12.5px}
.ix .en{font-weight:800}.ix .ar{flex:1;color:#4F5373;font-size:11.5px;text-align:right}
.ix .d{font-size:10px;font-weight:800;color:#A3262A;white-space:nowrap}
.letter{font-size:15px;font-weight:800;color:#A3262A;border-bottom:2px solid #0F1240;margin:8px 0 2px}
.letter:first-child{margin-top:0}
`

function band(blkWord: string, blkNum: string, mid: string, side: [string, string], qr: string) {
  return `<div class="band" dir="ltr"><div class="blk"><b>${blkWord}</b><i>${blkNum}</i></div>
<div class="mid"><div class="series">English Shortcut · 30 days to speak</div><div class="ar">${mid}</div></div>
<div class="side"><b>${side[0]}</b><span>${side[1]}</span></div><div class="qr">${qr}</div></div>`
}

const foot = (left: string, folio: string) => `<div class="foot" dir="ltr"><span>${left}</span><span>www.inglizi.com</span><span class="folio">${folio}</span></div>`

/**
 * A day as one page plus a second one kept in reserve: the conversation and the speech are blocks (`blk2`) that the
 * script moves to the second page, last one first, when the day runs well past A4; an unused second page is removed.
 */
function dayPage(n: number, origin: string, qr: string, owner: string, city: string) {
  const d = DAYS[n - 1], c = CONTENT[n - 1]
  const img = (p: string) => esc(origin + p)
  const cols = c.words.length <= 8 ? '' : c.words.length <= 10 ? ' c5' : ' c6'
  const words = c.words.map(w => `<div class="card">${w.img ? `<img src="${img(w.img)}" alt="">` : ''}<div class="en">${esc(w.en)}</div><div class="ar">${esc(w.ar)}</div></div>`).join('')
  const exprs = d.sentences.map((s, i) => `<div class="ex"><span class="k">${i + 1}</span><span class="en">${esc(s.en)}</span><span class="ar">${esc(s.ar)}</span></div>`).join('')
  const lines = c.talk.map(l => `<div class="line"><span class="who" style="background:${l.who === 'A' ? '#0F1240' : '#A3262A'}">${l.who}</span><div><div class="en">${esc(l.en)}</div><div class="ar">${esc(l.ar)}</div></div></div>`).join('')
  const [topic, topicAr] = speechTopic(d.week)
  const speech = speechOf(n, owner, city).map(l => `<div class="sp"><span class="en">${esc(l.en)}</span><span class="ar">${esc(l.ar)}</span></div>`).join('')
  const who = owner ? `<bdi>${esc(owner)}</bdi> · English Shortcut` : 'English Shortcut'
  return `<section class="page day"><div class="inner"><div class="flow">
${band('DAY', pad(n), esc(d.ar), [`Week ${d.week + 1}${d.review ? ' · Review' : ''}`, esc(WEEKS[d.week])], qr)}
<div class="title" dir="ltr"><div><h1>${esc(d.title)}</h1><span class="ar">${esc(d.ar)}</span></div>
<div class="plate"><span>NAME · الاسم</span>${owner ? `<b dir="auto">${esc(owner)}</b>` : '<i></i>'}<span class="t2">TEACHER · الأستاذ</span><b class="tn">${TEACHER.en}<span class="ar">${TEACHER.ar}</span></b></div></div>
<p class="task" dir="rtl">${esc(d.task)}</p>
<div class="head" dir="ltr"><span class="n">01</span><span class="t">Words</span><span class="rule"></span><span class="ar">الكلمات</span></div>
<div class="words${cols}" dir="ltr">${words}</div>
<div class="head" dir="ltr"><span class="n">02</span><span class="t">Expressions</span><span class="rule"></span><span class="ar">العبارات</span></div>
<div class="exprs" dir="ltr">${exprs}</div>
<div class="blk2"><div class="head" dir="ltr"><span class="n">03</span><span class="t">Conversation</span><span class="rule"></span><span class="ar">الحوار</span></div>
<div class="talk" dir="ltr"><img class="scene" src="${img(c.scene)}" alt=""><div class="lines" style="grid-template-rows:repeat(${Math.ceil(c.talk.length / 2)},auto)">${lines}</div></div></div>
<div class="blk2"><div class="head" dir="ltr"><span class="n">04</span><span class="t">My speech</span><span class="rule"></span><span class="ar">خطابي</span></div>
<div class="speech" dir="ltr"><div class="sp-top"><b>${esc(topic)}</b><span class="sec">${c.seconds} SECONDS</span><span class="ar">${esc(topicAr)}</span></div>${speech}</div></div>
</div></div>${foot(who, `${pad(n)} / ${TOTAL}`)}</section>
<section class="page cont"><div class="inner"><div class="flow">
${band('DAY', pad(n), esc(d.ar), ['Page 2', esc(WEEKS[d.week])], qr)}
<p class="cont-t" dir="ltr">${esc(d.title)} <span>· continued</span></p>
<div class="more"></div></div></div>${foot(who, `${pad(n)} / ${TOTAL} · 2`)}</section>`
}

function coverPage(n: number, origin: string, owner: string) {
  const words = wordIndex(n).length
  const exprs = DAYS.slice(0, n).reduce((k, d) => k + d.sentences.length, 0)
  const whole = n >= TOTAL
  return `<section class="page cover"><div class="inner" dir="ltr">
<div class="top"><span>ENGLISH SHORTCUT</span><span>A0 → A1</span></div>
<div><div class="big">MY ${n}<br>${n === 1 ? 'DAY' : 'DAYS'}</div><div class="sub">${whole ? 'Every word, every expression,<br>every conversation, every speech.' : `My notebook so far: day 1 to day ${n}.<br>${TOTAL - n} ${TOTAL - n === 1 ? 'day' : 'days'} to go.`}</div>
<div class="ar">${whole ? 'دفتري: كل ما تعلّمته في ثلاثين يومًا' : `دفتري: كل ما تعلّمته من اليوم 1 إلى اليوم ${n}`}</div>${owner ? `<div class="name">${esc(owner)}</div>` : ''}<div class="teacher">with ${TEACHER.en} · الأستاذ ${TEACHER.ar}</div></div>
<img class="art" data-bg="#0F1240" src="${esc(origin)}/shortcut/cheer.png" alt="">
<div class="stats"><div><b>${n}<small style="font-size:16px"> / ${TOTAL}</small></b><span>days</span></div><div><b>${words}</b><span>words</span></div><div><b>${exprs}</b><span>expressions</span></div><div><b>${n}</b><span>conversations</span></div></div>
</div></section>`
}

/**
 * The index of the words so far, cut into pages of three columns of fixed length (so every page keeps its band and
 * folio, and nothing is lost between pages); a column that starts inside a letter repeats the letter at its top.
 */
function indexPages(n: number, qr: string, owner: string, perColumn = 40) {
  const all = wordIndex(n)
  const perPage = perColumn * 3
  const pages: string[] = []
  for (let i = 0, p = 0; i < all.length; i += perPage, p++) {
    const cols = [0, 1, 2].map(c => {
      let last = ''
      return `<div>${all.slice(i + c * perColumn, i + (c + 1) * perColumn).map(w => {
        const L = w.en[0].toUpperCase()
        const head = L !== last ? `<div class="letter">${L}</div>` : ''
        last = L
        return `${head}<div class="ix"><span class="en">${esc(w.en)}</span><span class="ar">${esc(w.ar)}</span><span class="d">${w.days.map(pad).join(' · ')}</span></div>`
      }).join('')}</div>`
    }).join('')
    pages.push(`<section class="page"><div class="inner"><div class="flow">
${band('INDEX', 'A–Z', 'فهرس الكلمات', [`${all.length} words`, 'والأيام التي جاءت فيها'], qr)}
<div class="head" dir="ltr"><span class="n">A–Z</span><span class="t">All the words</span><span class="rule"></span><span class="ar">كل الكلمات</span></div>
<div class="index" dir="ltr">${cols}</div></div></div>${foot(owner ? `<bdi>${esc(owner)}</bdi> · English Shortcut` : 'English Shortcut', `INDEX ${p + 1}`)}</section>`)
  }
  return pages.join('')
}

/**
 * One day's sheet, or with `all` the whole notebook (cover, every day, A–Z index). `owner` and `city` are what the
 * student typed in the app (they fill the speech); `origin` is where the drawings are served from; `qr` holds the QR
 * code (an <svg>) for each page: the day in the app, or the app's home for the index.
 */
export function sheetHtml(which: number | 'all', opts: { origin: string; owner?: string; city?: string; qr: (day: number | 'home') => string }) {
  const owner = (opts.owner ?? '').trim().slice(0, 40)
  const city = (opts.city ?? '').trim().slice(0, 40)
  const body = which === 'all'
    ? coverPage(TOTAL, opts.origin, owner) + DAYS.map(d => dayPage(d.day, opts.origin, opts.qr(d.day), owner, city)).join('') + indexPages(TOTAL, opts.qr('home'), owner)
    : dayPage(which, opts.origin, opts.qr(which), owner, city)
  const title = which === 'all' ? 'English Shortcut · My 30 days' : `English Shortcut · Day ${which}`
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&display=block" rel="stylesheet">
<style>${CSS}</style></head><body>${body}
<script>
/* Chrome keeps any picture that is not a JPEG losslessly in a PDF (a day came to 2 MB, the notebook to 37), so each
   drawing is redrawn as a JPEG at twice its printed size. The page must share the drawings' origin (the route opens
   the site first) or the canvas cannot be read. */
function jpeg(){return Promise.all([].slice.call(document.images).map(function(im){return (im.complete?Promise.resolve():new Promise(function(r){im.onload=im.onerror=r})).then(function(){
  if(!im.naturalWidth)return;var w=im.getBoundingClientRect().width,k=Math.min(1,w*2.2/im.naturalWidth),c=document.createElement('canvas');
  c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);var x=c.getContext('2d');x.fillStyle=im.getAttribute('data-bg')||'#F5EFE3';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
  try{im.src=c.toDataURL('image/jpeg',0.82);return im.decode().catch(function(){})}catch(e){}})}))}
/* A page whose content is taller than its frame is scaled down to fit, so nothing ever spills onto a second sheet.
   With zoom, not a transform: Chrome lays a print out before transforms, so a transformed page still overflowed
   its sheet and lost its last rows (the conversation's end) to the next one. */
function fit(){document.querySelectorAll('.inner').forEach(function(box){var f=box.querySelector('.flow');if(!f)return;var H=box.getBoundingClientRect().height;for(var i=0;i<4;i++){var h=f.getBoundingClientRect().height;if(h<=H+0.5)break;f.style.zoom=String((parseFloat(f.style.zoom)||1)*H/h*0.995)}});window.__fit=true}
/* A day that runs well past its page (more than a gentle shrink can hide) moves its last blocks, the speech and
   then the conversation, to its second page; a second page left empty is taken out. */
function split(){document.querySelectorAll('section.day').forEach(function(pg){var box=pg.querySelector('.inner'),f=pg.querySelector('.flow'),H=box.getBoundingClientRect().height,cont=pg.nextElementSibling,more=cont.querySelector('.more'),bl=[].slice.call(f.querySelectorAll('.blk2'));
  while(f.getBoundingClientRect().height>H*1.06&&bl.length){more.insertBefore(bl.pop(),more.firstChild)}
  if(!more.children.length){cont.remove();return}
  [pg,cont].forEach(notes)})}
/* The room a split leaves at the foot of a page becomes ruled lines for the step-10 writing (the conversation and
   the speech written from memory). */
function notes(pg){var box=pg.querySelector('.inner'),f=pg.querySelector('.flow'),left=box.getBoundingClientRect().height-f.getBoundingClientRect().height-18;if(left<110)return;
  var n=document.createElement('div');n.className='notes';n.style.height=left+'px';n.setAttribute('dir','ltr');n.innerHTML='<div class="nt"><span>MY NOTES</span><span class="ar">اكتب هنا الحوار وخطابك من ذاكرتك</span></div><div class="rl">'+new Array(Math.max(1,Math.floor((left-30)/30))+1).join('<i></i>')+'</div>';f.appendChild(n)}
Promise.all([document.fonts.ready,new Promise(function(r){if(document.readyState==='complete')r();else window.addEventListener('load',r)})]).then(jpeg).then(function(){split();fit()},fit)
</script></body></html>`
}
