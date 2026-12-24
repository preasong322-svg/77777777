import { useEffect, useRef, useState } from 'react'
import {
  BookOpen,
  Check,
  ChevronDown,
  Palette,
  Search,
} from 'lucide-react'
import { AppView, DisplayMode } from '../types'

export type ThemeMode = 'light' | 'sage' | 'lavender' | 'rose' | 'white' | 'dark'

const THEME_OPTIONS: { id: ThemeMode; label: string; swatch: string; border: string }[] = [
  { id: 'light', label: '羊皮纸', swatch: '#FAF7F2', border: '#D6C8B4' },
  { id: 'sage', label: '浅绿色', swatch: '#F2F7F3', border: '#B5CFBC' },
  { id: 'lavender', label: '浅紫色', swatch: '#F6F3FA', border: '#C9BDE0' },
  { id: 'rose', label: '浅红色', swatch: '#FBF3F4', border: '#DFC0C5' },
  { id: 'white', label: '纯白色', swatch: '#FFFFFF', border: '#D4D4D8' },
  { id: 'dark', label: '夜间深色', swatch: '#1E1B18', border: '#4A433C' },
]

interface HeaderProps {
  bookNameZh: string
  currentChapter: number
  currentView: AppView
  theme: ThemeMode
  fontSizeStep: number
  displayMode: DisplayMode
  savedCount: number
  onChangeView: (view: AppView) => void
  onOpenChapterPicker: () => void
  onOpenSearch: () => void
  onChangeTheme: (theme: ThemeMode) => void
  onChangeFontSize: (step: number) => void
  onChangeDisplayMode: (mode: DisplayMode) => void
}

export function Header({
  bookNameZh,
  currentChapter,
  currentView,
  theme,
  fontSizeStep,
  displayMode,
  savedCount,
  onChangeView,
  onOpenChapterPicker,
  onOpenSearch,
  onChangeTheme,
  onChangeFontSize,
  onChangeDisplayMode,
}: HeaderProps) {
  const [themeMenuOpen, setThemeMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!themeMenuOpen) return
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false)
      }
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setThemeMenuOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleKey)
    }
  }, [themeMenuOpen])

  const navItems: { id: AppView; label: string }[] = [
    { id: 'reader', label: '阅读经文' },
    { id: 'saved', label: savedCount > 0 ? `阅读标注 ${savedCount}` : '阅读标注' },
    { id: 'history', label: '教会历史' },
    { id: 'knowledge', label: '智能问答' },
    { id: 'standards', label: '关于' },
  ]

  const cycleDisplayMode = () => {
    const order: DisplayMode[] = ['bilingual', 'zh', 'en']
    const next = order[(order.indexOf(displayMode) + 1) % order.length]
    onChangeDisplayMode(next)
  }

  const displayLabel =
    displayMode === 'bilingual' ? '中英' : displayMode === 'zh' ? '仅中' : '仅英'

  const activeTheme = THEME_OPTIONS.find((t) => t.id === theme) ?? THEME_OPTIONS[0]

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 92%, transparent)',
        borderColor: 'var(--border-hairline)',
        paddingTop: 'env(safe-area-inset-top, 0px)',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Brand + Book/Chapter selector */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            onClick={() => onChangeView('reader')}
            className="flex items-center gap-2 shrink-0 group cursor-pointer"
            title="Bible Insight · 圣经中英研读"
          >
            <span
              className="w-7 h-7 rounded-lg flex items-center justify-center border transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--accent)',
              }}
            >
              <BookOpen className="w-4 h-4" strokeWidth={1.75} />
            </span>
            <span className="font-semibold tracking-tight text-[15px] whitespace-nowrap hidden sm:inline">
              Bible Insight
            </span>
          </button>

          <span
            className="h-4 w-px hidden sm:inline-block"
            style={{ backgroundColor: 'var(--border-strong)' }}
          />

          <button
            onClick={onOpenChapterPicker}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--ink-primary)',
            }}
            title="选择旧约 / 新约书卷与章节"
          >
            <span className="truncate max-w-[125px] sm:max-w-none">{bookNameZh}</span>
            <span className="tabular-nums" style={{ color: 'var(--ink-secondary)' }}>
              {currentChapter} 章
            </span>
            <ChevronDown className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--ink-muted)' }} />
          </button>
        </div>

        {/* Center: Clean Navigation tabs */}
        <nav className="hidden md:flex items-center gap-1 shrink-0" aria-label="主导航">
          {navItems.map((item) => {
            const active = currentView === item.id
            return (
              <button
                key={item.id}
                onClick={() => onChangeView(item.id)}
                className="px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                  color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* Right: Search, language, font size & background color picker */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-[12px] border transition-colors whitespace-nowrap cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--ink-secondary)',
            }}
            title="搜索经文、出处、基督教史（Ctrl/⌘+K）"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">检索</span>
          </button>

          <button
            onClick={cycleDisplayMode}
            className="h-8 px-2.5 rounded-lg text-[12px] font-medium border transition-colors whitespace-nowrap cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--ink-secondary)',
            }}
            title="切换中英双语 / 仅中文 / 仅英文"
          >
            {displayLabel}
          </button>

          <div
            className="flex items-center h-8 rounded-lg border overflow-hidden shrink-0"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <button
              onClick={() => onChangeFontSize(Math.max(-1, fontSizeStep - 1))}
              disabled={fontSizeStep <= -1}
              className="px-1.5 sm:px-2 h-full text-[11px] font-medium disabled:opacity-35 transition-colors cursor-pointer"
              style={{ color: 'var(--ink-secondary)' }}
              title="缩小字号"
            >
              A−
            </button>
            <span
              className="w-px h-3.5"
              style={{ backgroundColor: 'var(--border-hairline)' }}
            />
            <button
              onClick={() => onChangeFontSize(Math.min(2, fontSizeStep + 1))}
              disabled={fontSizeStep >= 2}
              className="px-1.5 sm:px-2 h-full text-[12px] font-medium disabled:opacity-35 transition-colors cursor-pointer"
              style={{ color: 'var(--ink-secondary)' }}
              title="放大字号"
            >
              A+
            </button>
          </div>

          {/* Background color picker popover */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setThemeMenuOpen((o) => !o)}
              className="flex items-center gap-1.5 h-8 px-2 rounded-lg border transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: themeMenuOpen ? 'var(--accent)' : 'var(--border-hairline)',
                color: 'var(--ink-secondary)',
              }}
              title="背景颜色"
              aria-label="选择背景颜色"
              aria-expanded={themeMenuOpen}
            >
              <span
                className="w-3.5 h-3.5 rounded-full border shrink-0"
                style={{
                  backgroundColor: activeTheme.swatch,
                  borderColor: activeTheme.border,
                }}
              />
              <Palette className="w-3.5 h-3.5 hidden sm:inline" strokeWidth={1.7} />
            </button>

            {themeMenuOpen && (
              <div
                className="absolute right-0 mt-2 w-40 rounded-xl border p-1.5 z-50"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  boxShadow: 'var(--shadow-bar)',
                }}
                role="menu"
                aria-label="背景颜色选项"
              >
                <div
                  className="px-2 py-1 text-[11px] font-medium"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  背景颜色
                </div>
                {THEME_OPTIONS.map((opt) => {
                  const selected = opt.id === theme
                  return (
                    <button
                      key={opt.id}
                      onClick={() => {
                        onChangeTheme(opt.id)
                        setThemeMenuOpen(false)
                      }}
                      className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg text-[12.5px] transition-colors cursor-pointer"
                      style={{
                        backgroundColor: selected ? 'var(--accent-soft)' : 'transparent',
                        color: selected ? 'var(--accent)' : 'var(--ink-primary)',
                        fontWeight: selected ? 600 : 400,
                      }}
                      role="menuitemradio"
                      aria-checked={selected}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className="w-4 h-4 rounded-full border shrink-0"
                          style={{
                            backgroundColor: opt.swatch,
                            borderColor: opt.border,
                          }}
                        />
                        {opt.label}
                      </span>
                      {selected && <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
