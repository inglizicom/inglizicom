'use client'

/* The two videos of a day are too big for localStorage, so they live in the browser's IndexedDB (`shortcut-media`),
   keyed "d<day>-talk" / "d<day>-speech". They stay on the device until the upload to the academy is switched on. */

const open = () => new Promise<IDBDatabase>((res, rej) => {
  const r = indexedDB.open('shortcut-media', 1)
  r.onupgradeneeded = () => r.result.createObjectStore('v')
  r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error)
})

export async function putVideo(key: string, blob: Blob) {
  const db = await open()
  await new Promise<void>((res, rej) => { const t = db.transaction('v', 'readwrite'); t.objectStore('v').put(blob, key); t.oncomplete = () => res(); t.onerror = () => rej(t.error) })
}
export async function getVideo(key: string): Promise<Blob | null> {
  try {
    const db = await open()
    return await new Promise(res => { const q = db.transaction('v').objectStore('v').get(key); q.onsuccess = () => res((q.result as Blob) ?? null); q.onerror = () => res(null) })
  } catch { return null }
}
