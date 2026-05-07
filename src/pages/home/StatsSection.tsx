import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { useCountUp } from './useCountUp'
import { STATS } from './data'

function StatCard({ stat, started }: { stat: (typeof STATS)[number]; started: boolean }) {
  const count = useCountUp(stat.number, 1200, started)
  return (
    <div className="glass-card p-8 text-center">
      <div className="font-teko font-bold text-[48px] sm:text-[72px] text-brand-gold leading-none">
        {stat.prefix}{count}{stat.suffix}
      </div>
      <div className="font-teko font-medium text-[20px] text-white mt-2">{stat.label}</div>
      <div className="font-inter text-[14px] text-text-muted mt-1">{stat.sub}</div>
    </div>
  )
}

export default function StatsSection() {
  const statsRef = useRef<HTMLDivElement>(null)
  const statCardsRef = useRef<HTMLDivElement>(null)
  const [statsStarted, setStatsStarted] = useState(false)

  useGSAP(
    () => {
      if (!statsRef.current || !statCardsRef.current) return

      gsap.fromTo('.stats-header', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.6, ease: 'expo.out',
        scrollTrigger: { trigger: statsRef.current, start: 'top 80%' },
      })

      gsap.fromTo('.stat-card-item', { opacity: 0, y: 60, scale: 0.95 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.12, ease: 'expo.out',
        scrollTrigger: {
          trigger: statCardsRef.current,
          start: 'top 80%',
          onEnter: () => setStatsStarted(true),
        },
      })
    },
    { scope: statsRef }
  )

  return (
    <section
      ref={statsRef}
      className="relative section-padding"
      style={{
        backgroundImage: 'url(/stadium-bg.jpg)',
        backgroundAttachment: 'fixed',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-[rgba(30,58,95,0.85)]" />

      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="stats-header text-center mb-12">
          <p className="font-inter font-medium text-[13px] uppercase tracking-[2px] text-brand-gold mb-2">
            tournament numbers
          </p>
          <h2 className="font-teko font-semibold text-[36px] lg:text-[64px] uppercase text-white">
            数字见证历史
          </h2>
        </div>

        <div ref={statCardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, i) => (
            <div key={i} className="stat-card-item">
              <StatCard stat={stat} started={statsStarted} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
