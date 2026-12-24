import { ScriptureBook } from '../types'

const bookCache = new Map<string, ScriptureBook>()
const inflight = new Map<string, Promise<ScriptureBook>>()

export async function loadNtBook(bookCode: string): Promise<ScriptureBook> {
  const code = bookCode.toUpperCase()
  const cached = bookCache.get(code)
  if (cached) return cached

  const existing = inflight.get(code)
  if (existing) return existing

  const promise = fetch(`/bible/${code}.json`)
    .then((res) => {
      if (!res.ok) throw new Error(`无法加载书卷 ${code} (${res.status})`)
      return res.json() as Promise<ScriptureBook>
    })
    .then((book) => {
      bookCache.set(code, book)
      inflight.delete(code)
      return book
    })
    .catch((err) => {
      inflight.delete(code)
      throw err
    })

  inflight.set(code, promise)
  return promise
}

export function getCachedNtBook(bookCode: string): ScriptureBook | undefined {
  return bookCache.get(bookCode.toUpperCase())
}

export function getAllCachedNtBooks(): ScriptureBook[] {
  return Array.from(bookCache.values())
}

export async function loadAllNtBooks(
  codes: string[],
  onProgress?: (loaded: number, total: number) => void
): Promise<ScriptureBook[]> {
  let loaded = 0
  const results = await Promise.all(
    codes.map(async (code) => {
      const book = await loadNtBook(code)
      loaded += 1
      onProgress?.(loaded, codes.length)
      return book
    })
  )
  return results
}
