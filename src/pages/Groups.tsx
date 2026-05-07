import { useEffect } from 'react'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { groups } from '@/components/groups/groupData'
import GroupsHero from './groups/GroupsHero'
import GroupSection from './groups/GroupSection'
import CrossGroupComparison from './groups/CrossGroupComparison'

export default function Groups() {
  useDocumentTitle('12个小组深度分析 — 2026世界杯')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="w-full bg-dark-surface">
      <GroupsHero />

      {/* Group Color Legend */}
      <div className="sticky top-[72px] z-30 w-full bg-dark-surface/95 backdrop-blur-md border-b border-white/5 py-3">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            <span className="font-inter text-[11px] text-text-muted shrink-0 mr-1">快速跳转：</span>
            {groups.map(g => (
              <a
                key={g.letter}
                href={`#group-${g.letter}`}
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById(`group-${g.letter}`)?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/5 hover:border-white/15 hover:bg-white/5 transition-all duration-200 shrink-0"
              >
                <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: g.color }}>
                  <span className="font-teko font-bold text-[10px] text-white">{g.letter}</span>
                </div>
                <div className="flex items-center gap-0.5">
                  {g.teams.slice(0, 2).map(t => (
                    <span key={t.code} className="text-sm">{t.flag}</span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {groups.map((group, i) => (
        <GroupSection key={group.letter} group={group} index={i} />
      ))}

      <CrossGroupComparison />
    </main>
  )
}
