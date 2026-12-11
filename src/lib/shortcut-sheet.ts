/**
 * English Shortcut's day sheets: the PDF a student downloads at the end of a day (one A4 page with the day's eight
 * words, its five expressions and its conversation) and, after day 30, the whole notebook (a cover, the thirty
 * pages and an A–Z index of every word with the days it came in). Drawn in the books' look so the sheets sit next
 * to LA KAART: paper ground, a saffron band with a navy DAY block and a QR code back to the day in the app, square
 * white cards with the book's drawings, Bricolage for English and Alexandria at 80% ("Kaart Arabic") for Arabic.
 *
 * Pure: it only builds HTML. `/api/shortcut/sheet` prints it with headless Chrome. A page whose content runs
 * longer than A4 is scaled down by the script at the end (`fit`), which sets `window.__fit` when the page is ready;
 * before that the script turns every drawing into a JPEG at print size, which keeps a day's file small.
 */
import { CONTENT } from '@/data/shortcut/content'
import { DAYS, TOTAL, WEEKS } from '@/data/shortcut/days'

export const SITE = 'https://www.inglizi.com'

const esc = (s: string) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
const pad = (n: number) => String(n).padStart(2, '0')

/** Every word of the thirty days, A–Z, with the days it was taught on. */
export function wordIndex(): { en: string; ar: string; days: number[] }[] {
  const by = new Map<string, { en: string; ar: string; days: number[] }>()
  CONTENT.forEach((c, i) => c.words.forEach(w => {
    const k = w.en.toLowerCase()
    const e = by.get(k)
    if (e) { if (!e.days.includes(i + 1)) e.days.push(i + 1) } else by.set(k, { en: w.en, ar: w.ar, days: [i + 1] })
  }))
  return [...by.values()].sort((a, b) => a.en.localeCompare(b.en, 'en', { sensitivity: 'base' }))
}

/** Which file a request asks for: one day (1–30) or the whole notebook. */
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
.flow{transform-origin:top left}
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
.task{font-size:13px;font-weight:600;color:#4F5373;text-align:right;margin-top:8px}
.head{display:flex;align-items:center;gap:10px;margin:16px 0 9px}
.head .n{background:#0F1240;color:#F2B705;font-size:11px;font-weight:800;padding:3px 7px;letter-spacing:.08em}
.head .t{font-size:12px;font-weight:800;letter-spacing:.2em;text-transform:uppercase}
.head .rule{flex:1;height:2px;background:#0F1240}
.head .ar{font-size:15px;font-weight:700;color:#A3262A}
.words{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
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
.lines{columns:2;column-gap:18px;padding:10px 12px}
.line{break-inside:avoid;display:flex;gap:8px;margin-bottom:7px}
.who{width:20px;height:20px;flex-shrink:0;color:#fff;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;margin-top:1px}
.line .en{font-size:13.5px;font-weight:700;line-height:1.25}
.line .ar{font-size:12px;font-weight:600;color:#4F5373;margin-top:1px;text-align:left}
.foot{position:absolute;left:11mm;right:11mm;bottom:6mm;display:flex;align-items:center;justify-content:space-between;font-size:10px;font-weight:700;color:#4F5373;border-top:1.5px solid #0F1240;padding-top:5px}
.folio{background:#0F1240;color:#F2B705;font-weight:800;font-size:12px;padding:2px 8px}
.cover{background:#0F1240;color:#fff}
.cover .inner{display:flex;flex-direction:column;justify-content:space-between;bottom:12mm}
.cover .top{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:800;letter-spacing:.3em}
.cover .big{font-size:96px;font-weight:800;line-height:.92;letter-spacing:-.04em;color:#F2B705}
.cover .sub{font-size:30px;font-weight:800;margin-top:14px}
.cover .ar{font-size:26px;font-weight:700;margin-top:10px;color:#fff;text-align:left}
.cover .name{display:inline-block;background:#F2B705;color:#0F1240;font-size:22px;font-weight:800;padding:8px 16px;margin-top:28px}
.cover .art{display:block;height:330px;margin:0 auto}
.stats{display:grid;grid-template-columns:repeat(4,1fr);border:2px solid #F2B705}
.stats div{padding:12px;border-left:2px solid #F2B705}.stats div:first-child{border-left:0}
.stats b{display:block;font-size:30px;font-weight:800;color:#F2B705}.stats span{font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
.index{columns:3;column-gap:16px;background:#fff;border:2px solid #0F1240;padding:10px 12px}
.ix{break-inside:avoid;display:flex;align-items:baseline;gap:6px;padding:3px 0;border-bottom:1px dotted #E2DACB;font-size:12.5px}
.ix .en{font-weight:800}.ix .ar{flex:1;color:#4F5373;font-size:11.5px;text-align:right}
.ix .d{font-size:10px;font-weight:800;color:#A3262A;white-space:nowrap}
.letter{break-inside:avoid;break-after:avoid;font-size:15px;font-weight:800;color:#A3262A;border-bottom:2px solid #0F1240;margin:8px 0 2px}
.letter:first-child{margin-top:0}
`

function band(blkWord: string, blkNum: string, mid: string, side: [string, string], qr: string) {
  return `<div class="band" dir="ltr"><div class="blk"><b>${blkWord}</b><i>${blkNum}</i></div>
<div class="mid"><div class="series">English Shortcut · 30 days to speak</div><div class="ar">${mid}</div></div>
<div class="side"><b>${side[0]}</b><span>${side[1]}</span></div><div class="qr">${qr}</div></div>`
}

const foot = (left: string, folio: string) => `<div class="foot" dir="ltr"><span>${left}</span><span>www.inglizi.com</span><span class="folio">${folio}</span></div>`

function dayPage(n: number, origin: string, qr: string, owner: string) {
  const d = DAYS[n - 1], c = CONTENT[n - 1]
  const img = (p: string) => esc(origin + p)
  const words = c.words.map(w => `<div class="card">${w.img ? `<img src="${img(w.img)}" alt="">` : ''}<div class="en">${esc(w.en)}</div><div class="ar">${esc(w.ar)}</div></div>`).join('')
  const exprs = d.sentences.map((s, i) => `<div class="ex"><span class="k">${i + 1}</span><span class="en">${esc(s.en)}</span><span class="ar">${esc(s.ar)}</span></div>`).join('')
  const lines = c.talk.map(l => `<div class="line"><span class="who" style="background:${l.who === 'A' ? '#0F1240' : '#A3262A'}">${l.who}</span><div><div class="en">${esc(l.en)}</div><div class="ar">${esc(l.ar)}</div></div></div>`).join('')
  return `<section class="page"><div class="inner"><div class="flow">
${band('DAY', pad(n), esc(d.ar), [`Week ${d.week + 1}${d.review ? ' · Review' : ''}`, esc(WEEKS[d.week])], qr)}
<div class="title" dir="ltr"><div><h1>${esc(d.title)}</h1><span class="ar">${esc(d.ar)}</span></div>
<div class="plate"><span>NAME · الاسم</span>${owner ? `<b dir="auto">${esc(owner)}</b>` : '<i></i>'}</div></div>
<p class="task" dir="rtl">${esc(d.task)}</p>
<div class="head" dir="ltr"><span class="n">01</span><span class="t">Words</span><span class="rule"></span><span class="ar">الكلمات</span></div>
<div class="words" dir="ltr">${words}</div>
<div class="head" dir="ltr"><span class="n">02</span><span class="t">Expressions</span><span class="rule"></span><span class="ar">العبارات</span></div>
<div class="exprs" dir="ltr">${exprs}</div>
<div class="head" dir="ltr"><span class="n">03</span><span class="t">Conversation</span><span class="rule"></span><span class="ar">الحوار</span></div>
<div class="talk" dir="ltr"><img class="scene" src="${img(c.scene)}" alt=""><div class="lines">${lines}</div></div>
</div></div>${foot(owner ? `<bdi>${esc(owner)}</bdi> · English Shortcut` : 'English Shortcut', `${pad(n)} / ${TOTAL}`)}</section>`
}

function coverPage(origin: string, owner: string) {
  const words = wordIndex().length
  const exprs = DAYS.reduce((k, d) => k + d.sentences.length, 0)
  return `<section class="page cover"><div class="inner" dir="ltr">
<div class="top"><span>ENGLISH SHORTCUT</span><span>A0 → A1</span></div>
<div><div class="big">MY 30<br>DAYS</div><div class="sub">Every word, every expression,<br>every conversation.</div>
<div class="ar">دفتري: كل ما تعلّمته في ثلاثين يومًا</div>${owner ? `<div class="name">${esc(owner)}</div>` : ''}</div>
<img class="art" data-bg="#0F1240" src="${esc(origin)}/shortcut/cheer.png" alt="">
<div class="stats"><div><b>${TOTAL}</b><span>days</span></div><div><b>${words}</b><span>words</span></div><div><b>${exprs}</b><span>expressions</span></div><div><b>${TOTAL}</b><span>conversations</span></div></div>
</div></section>`
}

/** The index, cut into pages of a fixed number of rows so every page keeps its band and folio. */
function indexPages(qr: string, owner: string, perPage = 120) {
  const all = wordIndex()
  const pages: string[] = []
  for (let i = 0, p = 0; i < all.length; i += perPage, p++) {
    let last = ''
    const rows = all.slice(i, i + perPage).map(w => {
      const L = w.en[0].toUpperCase()
      const head = L !== last ? `<div class="letter">${L}</div>` : ''
      last = L
      return `${head}<div class="ix"><span class="en">${esc(w.en)}</span><span class="ar">${esc(w.ar)}</span><span class="d">${w.days.map(pad).join(' · ')}</span></div>`
    }).join('')
    pages.push(`<section class="page"><div class="inner"><div class="flow">
${band('INDEX', 'A–Z', 'فهرس الكلمات', [`${all.length} words`, 'والأيام التي جاءت فيها'], qr)}
<div class="head" dir="ltr"><span class="n">A–Z</span><span class="t">All the words</span><span class="rule"></span><span class="ar">كل الكلمات</span></div>
<div class="index" dir="ltr">${rows}</div></div></div>${foot(owner ? `<bdi>${esc(owner)}</bdi> · English Shortcut` : 'English Shortcut', `INDEX ${p + 1}`)}</section>`)
  }
  return pages.join('')
}

/**
 * The document for one day or for the whole notebook. `origin` is where the drawings are served from; `qr` holds
 * the QR code (an <svg>) for each page: the day in the app, or the app's home for the cover and index.
 */
export function sheetHtml(which: number | 'all', opts: { origin: string; owner?: string; qr: (day: number | 'home') => string }) {
  const owner = (opts.owner ?? '').trim().slice(0, 40)
  const body = which === 'all'
    ? coverPage(opts.origin, owner) + DAYS.map(d => dayPage(d.day, opts.origin, opts.qr(d.day), owner)).join('') + indexPages(opts.qr('home'), owner)
    : dayPage(which, opts.origin, opts.qr(which), owner)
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
/* A page whose content is taller than its frame is scaled down to fit, so nothing ever spills onto a second sheet. */
function fit(){document.querySelectorAll('.inner').forEach(function(box){var f=box.querySelector('.flow');if(!f)return;var h=f.getBoundingClientRect().height,H=box.getBoundingClientRect().height;if(h>H){var k=H/h;f.style.transform='scale('+k+')';f.style.width=(100/k)+'%'}});window.__fit=true}
Promise.all([document.fonts.ready,new Promise(function(r){if(document.readyState==='complete')r();else window.addEventListener('load',r)})]).then(jpeg).then(fit,fit)
</script></body></html>`
}
