import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { Star, Zap, Activity, History, ChevronDown, ChevronUp } from 'lucide-react'
import type { Team } from '@/components/groups/groupData'

interface TeamDetailCardProps {
  team: Team
  groupColor: string
  index: number
}

export default function TeamDetailCard({ team, groupColor, index }: TeamDetailCardProps) {
  const [expanded, setExpanded] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!cardRef.current) return
    gsap.fromTo(cardRef.current, { opacity: 0, y: 30 }, {
      opacity: 1, y: 0, duration: 0.5, delay: index * 0.1, ease: 'expo.out',
      scrollTrigger: { trigger: cardRef.current, start: 'top 92%', once: true },
    })
  }, [index])

  return (
    <div
      ref={cardRef}
      className="rounded-xl border border-white/10 backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-white/20 hover:-translate-y-1 hover:shadow-glass"
      style={{ background: 'var(--glass-base)' }}
    >
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl">{team.flag}</span>
          <div>
            <h4 className="font-teko font-semibold text-lg text-white leading-tight">{team.name}</h4>
            <span className="font-inter text-[11px] text-text-muted">{team.code} · FIFA #{team.fifaRank}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className="inline-block px-2.5 py-0.5 rounded-full font-inter text-[11px] font-medium"
            style={{ background: `${team.statusColor}22`, color: team.statusColor, border: `1px solid ${team.statusColor}44` }}
          >
            {team.status}
          </span>
          <span
            className="inline-block px-2 py-0.5 rounded-full font-teko text-[11px] font-semibold"
            style={{ background: `${groupColor}22`, color: groupColor }}
          >
            {team.odds}
          </span>
        </div>
      </div>

      <div className="p-4 grid grid-cols-3 gap-3 border-b border-white/5">
        <div>
          <p className="font-inter text-[11px] text-text-muted mb-0.5">世界杯次数</p>
          <p className="font-teko font-semibold text-base text-white">{team.wcAppearances}</p>
        </div>
        <div>
          <p className="font-inter text-[11px] text-text-muted mb-0.5">最好成绩</p>
          <p className="font-teko font-semibold text-base text-white">{team.wcBest}</p>
        </div>
        <div>
          <p className="font-inter text-[11px] text-text-muted mb-0.5">近期状态</p>
          <p className="font-teko font-semibold text-base text-white">{team.recentForm.split(' ')[1]}</p>
        </div>
      </div>

      <div className="p-4 border-b border-white/5">
        <p className="font-inter text-[11px] text-text-muted mb-1.5 flex items-center gap-1">
          <Star size={11} /> 核心球员
        </p>
        <div className="flex flex-wrap gap-1">
          {team.playerDetails.map((p, i) => (
            <span key={i} className="font-inter text-[12px] text-text-secondary bg-white/5 px-2 py-0.5 rounded">{p}</span>
          ))}
        </div>
      </div>

      {expanded && (
        <div className="p-4 border-b border-white/5 space-y-3">
          <div>
            <p className="font-inter text-[11px] text-text-muted mb-1 flex items-center gap-1">
              <Zap size={11} /> 优势
            </p>
            <ul className="space-y-1">
              {team.strengths.map((s, i) => (
                <li key={i} className="font-inter text-[12px] text-text-secondary flex items-start gap-1.5">
                  <span style={{ color: groupColor }}>▸</span> {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-inter text-[11px] text-text-muted mb-1 flex items-center gap-1">
              <Activity size={11} /> 劣势
            </p>
            <ul className="space-y-1">
              {team.weaknesses.map((w, i) => (
                <li key={i} className="font-inter text-[12px] text-text-secondary flex items-start gap-1.5">
                  <span className="text-brand-red">▸</span> {w}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-inter text-[11px] text-text-muted mb-1 flex items-center gap-1">
              <History size={11} /> 世界杯历史
            </p>
            <p className="font-inter text-[12px] text-text-secondary">{team.wcHistory}</p>
          </div>
        </div>
      )}

      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-3 flex items-center justify-center gap-1 text-text-muted hover:text-white transition-colors"
      >
        <span className="font-inter text-[12px]">{expanded ? '收起' : '展开详情'}</span>
        {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
    </div>
  )
}
