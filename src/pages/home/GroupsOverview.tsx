import { useRef, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { cn } from '@/lib/utils'
import { HOME_GROUPS } from './data'

export default function GroupsOverview() {
  const groupsRef = useRef<HTMLDivElement>(null)

  // Fix: Precompute random widths so they don't change on every render
  const probWidths = useMemo(() => {
    return HOME_GROUPS.map(() => 75 + Math.random() * 20)
  }, [])

  useGSAP(
    () => {
      if (!groupsRef.current) return

      gsap.fromTo('.groups-header', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.6, ease: 'expo.out',
        scrollTrigger: { trigger: groupsRef.current, start: 'top 80%' },
      })

      gsap.fromTo('.group-card', { opacity: 0, y: 50, scale: 0.95 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.08, ease: 'expo.out',
        scrollTrigger: { trigger: '.groups-grid', start: 'top 85%' },
      })
    },
    { scope: groupsRef }
  )

  return (
    <section ref={groupsRef} className="bg-dark-surface section-padding">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="groups-header text-center mb-12">
          <h2 className="font-teko font-semibold text-[36px] lg:text-[64px] uppercase text-white">
            12个小组，48支球队
          </h2>
          <p className="font-inter text-[18px] text-text-secondary mt-2">
            每组前两名+8个最佳第三名晋级32强
          </p>
        </div>

        <div className="groups-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {HOME_GROUPS.map((group, gi) => (
            <Link
              to="/groups"
              key={group.letter}
              className="group-card block glass-card overflow-hidden group/link"
              style={{ borderRadius: '12px' }}
            >
              <div
                className="h-1 w-full transition-shadow duration-300"
                style={{ backgroundColor: group.color, boxShadow: 'none' }}
              />

              <div className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: group.color }}
                  >
                    <span className="font-teko font-bold text-[20px] text-white">{group.letter}</span>
                  </div>
                  <div>
                    <span className="font-teko font-semibold text-[20px] text-white">{group.letter}组</span>
                    <span className="font-inter text-[12px] text-text-muted ml-2">小组</span>
                  </div>
                </div>

                <div className="space-y-0">
                  {group.teams.map((team, ti) => (
                    <div
                      key={ti}
                      className={cn(
                        'flex items-center justify-between py-2.5',
                        ti < group.teams.length - 1 && 'border-b border-border-dark'
                      )}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-[20px]">{team.flag}</span>
                        <span className="font-inter font-medium text-[14px] text-white">{team.name}</span>
                      </div>
                      <span
                        className="font-teko font-semibold text-[12px] px-2 py-0.5 rounded"
                        style={{ backgroundColor: group.color + '33', color: group.color }}
                      >
                        {team.rank}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-3 border-t border-border-dark">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-inter text-[12px] text-text-muted">小组出线概率</span>
                    <span className="font-teko font-semibold text-[13px] text-white">{group.teams[0].name}</span>
                  </div>
                  <div className="w-full h-1.5 bg-[rgba(255,255,255,0.08)] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ backgroundColor: group.color, width: `${probWidths[gi]}%` }}
                    />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
