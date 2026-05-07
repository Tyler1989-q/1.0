import { useRef, useState, useEffect } from 'react'
import gsap from 'gsap'
import { Trophy, Activity, Zap, BarChart3 } from 'lucide-react'
import { groups, groupStrengthRankings, predictedRoundOf32, darkHorses } from '@/components/groups/groupData'

export default function CrossGroupComparison() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [heatmapVisible, setHeatmapVisible] = useState(false)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      const bars = sectionRef.current?.querySelectorAll('.strength-bar')
      if (bars) {
        gsap.fromTo(bars, { width: 0 }, {
          width: (_i: number, el: HTMLElement) => el.dataset.width || '0%',
          duration: 0.8, stagger: 0.06, ease: 'expo.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
        })
      }

      gsap.fromTo(
        sectionRef.current?.querySelectorAll('.qualifier-badge') || [],
        { opacity: 0, scale: 0 },
        {
          opacity: 1, scale: 1, duration: 0.4, stagger: 0.03,
          ease: 'back.out(1.7)',
          scrollTrigger: { trigger: sectionRef.current?.querySelector('.qualifiers-grid'), start: 'top 90%', once: true },
        }
      )

      gsap.fromTo(
        sectionRef.current?.querySelectorAll('.heatmap-cell') || [],
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1, scale: 1, duration: 0.5, stagger: 0.04,
          ease: 'expo.out',
          scrollTrigger: { trigger: sectionRef.current?.querySelector('.heatmap-grid'), start: 'top 90%', once: true },
          onComplete: () => setHeatmapVisible(true),
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const maxAvgRank = Math.max(...groupStrengthRankings.map(g => g.avgRank))

  function getHeatColor(prob: number): string {
    if (prob >= 80) return '#1A6E35'
    if (prob >= 60) return '#48BB78'
    if (prob >= 40) return '#ECC94B'
    if (prob >= 20) return '#ED8936'
    return '#E22B4A'
  }

  return (
    <section ref={sectionRef} className="w-full py-16 lg:py-24 bg-dark-surface">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="mb-12">
          <h2 className="font-teko font-semibold text-4xl lg:text-5xl text-white uppercase tracking-tight mb-2">
            小组横向对比
          </h2>
          <p className="font-inter text-base text-text-secondary">
            各小组实力分布与出线形势一览
          </p>
        </div>

        <div className="mb-16">
          <h3 className="font-teko font-semibold text-2xl text-white mb-6 flex items-center gap-2">
            <BarChart3 size={20} className="text-brand-gold" /> 各组实力排名
          </h3>
          <div className="space-y-3">
            {[...groupStrengthRankings].sort((a, b) => a.avgRank - b.avgRank).map((g) => {
              const group = groups.find(grp => grp.letter === g.group)
              const color = group?.color || '#fff'
              const widthPct = ((maxAvgRank - g.avgRank) / (maxAvgRank - 25)) * 100
              return (
                <div key={g.group} className="flex items-center gap-4">
                  <span className="font-teko font-semibold text-base w-10 text-right" style={{ color }}>{g.label}</span>
                  <div className="flex-1 h-7 bg-white/5 rounded-full overflow-hidden relative">
                    <div
                      className="strength-bar h-full rounded-full flex items-center px-3"
                      data-width={`${widthPct}%`}
                      style={{ background: `${color}bb`, width: '0%' }}
                    >
                      <span className="font-inter text-[11px] text-white/80 truncate">{g.teams}</span>
                    </div>
                  </div>
                  <span className="font-inter text-sm text-white w-14 text-right">avg.{g.avgRank.toFixed(1)}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="mb-16">
          <h3 className="font-teko font-semibold text-2xl text-white mb-6 flex items-center gap-2">
            <Activity size={20} className="text-brand-gold" /> 出线概率热力图
          </h3>
          <div className="heatmap-grid grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-1">
            {groups.map(g =>
              g.teams.map(t => (
                <div
                  key={`${g.letter}-${t.code}`}
                  className="heatmap-cell relative aspect-square rounded-lg flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-110 hover:z-10"
                  style={{ background: `${getHeatColor(t.advanceProb)}33`, border: `1px solid ${getHeatColor(t.advanceProb)}44` }}
                  title={`${t.name} — 出线概率 ${t.advanceProb}%`}
                >
                  <span className="text-lg">{t.flag}</span>
                  {heatmapVisible && (
                    <span className="absolute bottom-0.5 right-1 font-teko text-[10px] text-white/70">{t.advanceProb}%</span>
                  )}
                </div>
              ))
            )}
          </div>
          <div className="flex items-center gap-4 mt-4 flex-wrap">
            <span className="font-inter text-[12px] text-text-muted">概率区间：</span>
            {[
              { label: '80%+', color: '#1A6E35' },
              { label: '60-80%', color: '#48BB78' },
              { label: '40-60%', color: '#ECC94B' },
              { label: '20-40%', color: '#ED8936' },
              { label: '<20%', color: '#E22B4A' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-1">
                <div className="w-3 h-3 rounded" style={{ background: item.color }} />
                <span className="font-inter text-[11px] text-text-muted">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h3 className="font-teko font-semibold text-2xl text-white mb-6 flex items-center gap-2">
            <Trophy size={20} className="text-brand-gold" /> 预测32强名单
          </h3>
          <div className="qualifiers-grid grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-3">
            {predictedRoundOf32.map((team, i) => (
              <div
                key={`${team.name}-${i}`}
                className="qualifier-badge flex flex-col items-center gap-1.5 p-3 rounded-xl border border-white/10 backdrop-blur-sm hover:border-white/20 hover:-translate-y-1 transition-all duration-300"
                style={{ background: 'var(--glass-base)' }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-2xl relative"
                  style={{ background: `${team.color}22` }}
                >
                  {team.flag}
                  <div
                    className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-dark-surface"
                    style={{ background: team.color }}
                  />
                </div>
                <span className="font-inter text-[11px] text-white text-center leading-tight">{team.name}</span>
                <span
                  className="font-teko text-[10px] px-1.5 py-0 rounded"
                  style={{
                    color: team.type === 'winner' ? team.color : team.type === 'runner' ? '#B1B1B1' : '#7E7D85',
                    background: `${team.color}15`,
                  }}
                >
                  {team.type === 'winner' ? '小组第一' : team.type === 'runner' ? '小组第二' : '第三名'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-teko font-semibold text-2xl text-white mb-6 flex items-center gap-2">
            <Zap size={20} className="text-brand-gold" /> 黑马候选
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {darkHorses.map((dh) => (
              <div
                key={dh.name}
                className="rounded-xl border border-white/10 p-5 backdrop-blur-sm hover:border-white/20 hover:-translate-y-1 hover:shadow-glass transition-all duration-300"
                style={{ background: 'var(--glass-base)' }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{dh.flag}</span>
                  <div>
                    <h4 className="font-teko font-semibold text-xl text-white">{dh.name}</h4>
                    <span className="font-inter text-[11px] text-text-muted">{dh.group}</span>
                  </div>
                  <span
                    className="ml-auto font-teko font-bold text-base px-2.5 py-0.5 rounded-full"
                    style={{ background: `${dh.color}22`, color: dh.color }}
                  >
                    {dh.odds}
                  </span>
                </div>
                <p className="font-inter text-[13px] text-text-secondary leading-relaxed">{dh.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
