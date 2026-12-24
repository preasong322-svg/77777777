import {
  Bookmark,
  BookOpen,
  Compass,
  Landmark,
  Search,
} from 'lucide-react'
import { AppView } from '../types'

interface BottomNavProps {
  currentView: AppView
  savedCount: number
  onChangeView: (view: AppView) => void
}

const ITEMS: { id: AppView; label: string; icon: typeof BookOpen }[] = [
  { id: 'reader', label: '阅读经文', icon: BookOpen },
  { id: 'saved', label: '阅读标注', icon: Bookmark },
  { id: 'history', label: '教会历史', icon: Landmark },
  { id: 'knowledge', label: '智能问答', icon: Search },
  { id: 'standards', label: '关于', icon: Compass },
]

export function BottomNav({
  currentView,
  savedCount,
  onChangeView,
}: BottomNavProps) {
  return (
    <nav
      aria-label="主导航"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t bottom-nav-safe backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-surface) 92%, transparent)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="grid grid-cols-5 h-[58px]">
        {ITEMS.map((item) => {
          const active = currentView === item.id
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => onChangeView(item.id)}
              className="relative flex flex-col items-center justify-center gap-0.5 text-[11px] transition-colors cursor-pointer"
              style={{
                color: active ? 'var(--accent)' : 'var(--ink-muted)',
                fontWeight: active ? 600 : 400,
              }}
            >
              {active && (
                <span
                  className="absolute top-0 w-7 h-[2px] rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              )}
              <div className="relative">
                <Icon className="w-[19px] h-[19px]" strokeWidth={active ? 2 : 1.65} />
                {item.id === 'saved' && savedCount > 0 && (
                  <span
                    className="absolute -top-1 -right-2 min-w-[14px] h-[14px] px-1 rounded-full text-[9px] flex items-center justify-center text-white tabular-nums"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    {savedCount > 99 ? '99+' : savedCount}
                  </span>
                )}
              </div>
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
