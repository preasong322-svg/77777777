import { useCallback, useEffect, useRef, useState } from 'react'

export type SpeechLang = 'zh' | 'en'
export type SpeechMode = 'zh' | 'en' | 'bilingual'

export interface SpeechItem {
  verse: number
  lang: SpeechLang
  text: string
}

function pickVoice(targetLang: SpeechLang): SpeechSynthesisVoice | undefined {
  try {
    const voices = window.speechSynthesis.getVoices()
    if (!voices || voices.length === 0) return undefined
    const preferred = targetLang === 'zh' ? ['zh-CN', 'zh-SG', 'zh-Hans', 'zh'] : ['en-US', 'en-GB', 'en']
    for (const prefix of preferred) {
      const exact = voices.find((v) => v.lang.toLowerCase() === prefix.toLowerCase())
      if (exact) return exact
    }
    const base = targetLang === 'zh' ? 'zh' : 'en'
    return voices.find((v) => v.lang.toLowerCase().startsWith(base))
  } catch {
    return undefined
  }
}

export function useSpeechReader() {
  const supported =
    typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
  const [speaking, setSpeaking] = useState(false)
  const [mode, setMode] = useState<SpeechMode>('zh')
  const [activeVerse, setActiveVerse] = useState<number | null>(null)
  const [activeLang, setActiveLang] = useState<SpeechLang | null>(null)
  const [error, setError] = useState<string | null>(null)
  const queueRef = useRef<SpeechItem[]>([])
  const idxRef = useRef(0)
  const runIdRef = useRef(0)

  const stop = useCallback(() => {
    runIdRef.current += 1
    queueRef.current = []
    idxRef.current = 0
    if (supported) {
      try {
        window.speechSynthesis.cancel()
      } catch {
        // ignore sandbox restrictions
      }
    }
    setSpeaking(false)
    setActiveVerse(null)
    setActiveLang(null)
  }, [supported])

  const speakNext = useCallback(
    (runId: number) => {
      if (runId !== runIdRef.current || !supported) return
      const item = queueRef.current[idxRef.current]
      if (!item) {
        setSpeaking(false)
        setActiveVerse(null)
        setActiveLang(null)
        return
      }
      setActiveVerse(item.verse)
      setActiveLang(item.lang)
      const utter = new SpeechSynthesisUtterance(item.text)
      utter.lang = item.lang === 'zh' ? 'zh-CN' : 'en-US'
      const matchedVoice = pickVoice(item.lang)
      if (matchedVoice) utter.voice = matchedVoice
      utter.rate = item.lang === 'zh' ? 0.96 : 0.95
      utter.onend = () => {
        if (runId !== runIdRef.current) return
        idxRef.current += 1
        speakNext(runId)
      }
      utter.onerror = (ev) => {
        if (runId !== runIdRef.current) return
        if (ev?.error === 'canceled' || ev?.error === 'interrupted') return
        setSpeaking(false)
        setActiveVerse(null)
        setActiveLang(null)
        setError('当前浏览器语音引擎暂不可用')
      }
      try {
        window.speechSynthesis.speak(utter)
      } catch {
        if (runId !== runIdRef.current) return
        setSpeaking(false)
        setActiveVerse(null)
        setActiveLang(null)
        setError('当前浏览器语音引擎暂不可用')
      }
    },
    [supported]
  )

  const play = useCallback(
    (items: SpeechItem[], selectedMode: SpeechMode) => {
      setError(null)
      if (!supported) {
        setError('当前浏览器不支持语音朗读')
        return
      }
      if (items.length === 0) {
        setError('当前章暂无可朗读经文')
        return
      }
      stop()
      const runId = runIdRef.current
      queueRef.current = items
      idxRef.current = 0
      setMode(selectedMode)
      setSpeaking(true)
      speakNext(runId)
    },
    [supported, stop, speakNext]
  )

  useEffect(() => {
    return () => {
      stop()
    }
  }, [stop])

  return {
    supported,
    speaking,
    mode,
    activeVerse,
    activeLang,
    error,
    play,
    stop,
  }
}
