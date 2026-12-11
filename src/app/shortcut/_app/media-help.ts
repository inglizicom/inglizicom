'use client'
/* Why the camera or the microphone did not open, said plainly. Most buyers arrive from an ad and open the app inside
   Instagram, Facebook or TikTok, whose built-in browsers often refuse the camera and microphone; the fix there is to
   open the same link in Chrome or Safari. Used by the speaking exercise (speech.ts) and the recordings (VideoRec). */

/** True inside the in-app browser of a social app (where recording often cannot work). */
export function inAppBrowser(): string | null {
  if (typeof navigator === 'undefined') return null
  const ua = navigator.userAgent || ''
  if (/Instagram/i.test(ua)) return 'Instagram'
  if (/FBAN|FBAV|FB_IAB|FBIOS|Messenger/i.test(ua)) return 'Facebook'
  if (/musical_ly|TikTok|BytedanceWebview/i.test(ua)) return 'TikTok'
  if (/Snapchat/i.test(ua)) return 'Snapchat'
  if (/\bLine\//i.test(ua)) return 'Line'
  return null
}

const OPEN_OUTSIDE = 'افتح هذا الرابط في Chrome أو Safari: اضغط على ⋮ أو ••• في أعلى الشاشة ثم «فتح في المتصفح».'

/** The Arabic message for a failed getUserMedia. `cam`: the camera was asked for too. */
export function mediaError(e: unknown, cam: boolean): string {
  const app = inAppBrowser()
  const name = (e as { name?: string })?.name ?? ''
  const what = cam ? 'الكاميرا والميكروفون' : 'الميكروفون'
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    return app ? `متصفح ${app} لا يسمح بالتسجيل. ${OPEN_OUTSIDE}` : 'هذا المتصفح لا يسمح بالتسجيل. افتح الرابط في Chrome أو Safari.'
  }
  if (name === 'NotAllowedError' || name === 'SecurityError') {
    if (app) return `متصفح ${app} منع ${what}. ${OPEN_OUTSIDE}`
    return `رُفض الإذن باستعمال ${what}. اضغط على رمز القفل 🔒 بجانب عنوان الموقع، واسمح بـ${what}، ثم أعد تحميل الصفحة.`
  }
  if (name === 'NotFoundError' || name === 'OverconstrainedError') {
    return cam ? 'لم نجد كاميرا في هذا الجهاز. اختر «بالصوت فقط».' : 'لم نجد ميكروفونًا في هذا الجهاز.'
  }
  if (name === 'NotReadableError' || name === 'AbortError') {
    return `${what} مستعمَل في تطبيق آخر (مكالمة أو كاميرا). أغلقه ثم أعد المحاولة.`
  }
  return app ? `لم نستطع فتح ${what}. ${OPEN_OUTSIDE}` : `لم نستطع فتح ${what}. أعد المحاولة، أو افتح الرابط في Chrome أو Safari.`
}
