import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { History, Target } from 'lucide-react'
import type { Group } from '@/components/groups/groupData'
import ProbabilityBar from './ProbabilityBar'
import TeamDetailCard from './TeamDetailCard'

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

interface GroupSectionProps {
  group: Group
  index: number
}

export default function GroupSection({ group, index }: GroupSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const tableRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !headerRef.current || !tableRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current, { opacity: 0, x: -40 }, {
        opacity: 1, x: 0, duration: 0.7, ease: 'expo.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
      })
      gsap.fromTo(tableRef.current, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.6, delay: 0.2, ease: 'expo.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const isOdd = index % 2 === 0

  return (
    <section
      id={`group-${group.letter}`}
      ref={sectionRef}
      className="relative w-full py-16 lg:py-20"
      style={{ background: isOdd ? '#0F0B1A' : '#1E3A5F' }}
    >
      <div className="absolute left-0 top-0 bottom-0 w-1" style={{ background: group.color }} />

      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div ref={headerRef} className="mb-8">
          <div className="flex items-center gap-4 mb-3">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center shrink-0"
              style={{ background: group.color }}
            >
              <span className="font-teko font-bold text-2xl text-white">{group.letter}</span>
            </div>
            <div>
              <h2 className="font-teko font-bold text-4xl lg:text-5xl text-white uppercase tracking-tight leading-none">
                {group.letter}组
                <span className="block h-[3px] w-16 mt-1 rounded-full" style={{ background: group.color }} />
              </h2>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ background: group.color }} />
              <span className="font-inter text-[12px] text-text-muted">{group.color}</span>
            </div>
          </div>
          <p className="font-inter text-base text-text-secondary max-w-2xl">{group.summary}</p>
        </div>

        <div
          ref={tableRef}
          className="rounded-xl border border-white/10 overflow-hidden"
          style={{ background: 'var(--glass-base)', backdropFilter: 'blur(10px)' }}
        >
          <div className="hidden lg:grid grid-cols-12 gap-4 px-5 py-3.5 bg-white/5">
            <div className="col-span-1 font-inter font-semibold text-[11px] uppercase text-text-muted tracking-wider">排名</div>
            <div className="col-span-3 font-inter font-semibold text-[11px] uppercase text-text-muted tracking-wider">球队</div>
            <div className="col-span-2 font-inter font-semibold text-[11px] uppercase text-text-muted tracking-wider">FIFA排名</div>
            <div className="col-span-3 font-inter font-semibold text-[11px] uppercase text-text-muted tracking-wider">出线概率</div>
            <div className="col-span-3 font-inter font-semibold text-[11px] uppercase text-text-muted tracking-wider">关键球员 / 赔率</div>
          </div>

          {group.teams.map((team, i) => (
            <div
              key={team.code}
              className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-4 px-5 py-4 border-t border-white/5 hover:bg-white/[0.03] transition-colors items-center"
            >
              <div className="lg:col-span-1 flex items-center gap-2">
                <span className="font-teko font-bold text-xl" style={{ color: group.color }}>{i + 1}</span>
              </div>
              <div className="lg:col-span-3 flex items-center gap-3">
                <span className="text-xl">{team.flag}</span>
                <div>
                  <span className="font-inter font-semibold text-[15px] text-white">{team.name}</span>
                  <span className="lg:hidden font-inter text-[12px] text-text-muted ml-2">FIFA #{team.fifaRank}</span>
                </div>
              </div>
              <div className="lg:col-span-2 hidden lg:block">
                <span className="font-inter font-medium text-sm text-text-secondary">#{team.fifaRank}</span>
              </div>
              <div className="lg:col-span-3">
                <ProbabilityBar value={team.advanceProb} color={group.color} isTop2={i < 2} delay={i * 0.08} />
              </div>
              <div className="lg:col-span-3 flex flex-col lg:flex-row lg:items-center gap-1 lg:gap-3">
                <span className="font-inter text-[13px] text-text-secondary truncate">
                  {team.keyPlayers.join(', ')}
                </span>
                <span
                  className="font-teko font-semibold text-sm shrink-0 px-2 py-0.5 rounded-full self-start"
                  style={{ background: `${group.color}22`, color: group.color }}
                >
                  {team.odds}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mt-8">
          {group.teams.map((team, i) => (
            <TeamDetailCard key={team.code} team={team} groupColor={group.color} index={i} />
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-white/10 p-5 lg:p-6" style={{ background: 'var(--glass-base)', backdropFilter: 'blur(10px)' }}>
          <h3 className="font-teko font-semibold text-xl text-white mb-4 flex items-center gap-2">
            <History size={18} className="text-text-muted" /> 历史交锋
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {group.h2h.map((match, i) => (
              <div key={i} className="rounded-lg bg-white/5 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-inter font-medium text-[13px] text-white">{match.teamA}</span>
                  <span className="font-inter text-[11px] text-text-muted">vs</span>
                  <span className="font-inter font-medium text-[13px] text-white">{match.teamB}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-inter text-[12px] text-text-secondary">{match.record}</span>
                  <span className="font-inter text-[11px] text-text-muted">{match.lastMeeting}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-white/10 p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4" style={{ background: 'var(--glass-base)', backdropFilter: 'blur(10px)' }}>
          <div>
            <h3 className="font-teko font-semibold text-xl text-white mb-1 flex items-center gap-2">
              <Target size={18} style={{ color: group.color }} /> 出线预测
            </h3>
            <p className="font-teko text-lg text-text-secondary">{group.prediction}</p>
          </div>
          <div className="flex items-center gap-3">
            {group.teams.slice(0, 3).map((team, i) => (
              <div key={team.code} className="flex flex-col items-center gap-1">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg border-2"
                  style={{
                    borderColor: i < 2 ? group.color : 'transparent',
                    background: i < 2 ? `${group.color}22` : 'rgba(255,255,255,0.05)',
                    opacity: i < 2 ? 1 : 0.5,
                  }}
                >
                  {team.flag}
                </div>
                <span className={cn('font-inter text-[10px]', i < 2 ? 'text-white' : 'text-text-muted')}>
                  {i === 0 ? '第1' : i === 1 ? '第2' : '第3'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
