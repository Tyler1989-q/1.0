import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { cn } from '@/lib/utils'
import { TIMELINE } from './data'

export default function Timeline() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const timelineLineRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!timelineRef.current || !timelineLineRef.current) return

      gsap.fromTo(timelineLineRef.current, { scaleY: 0 }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 70%',
          end: 'bottom 50%',
          scrub: true,
        },
      })

      const nodes = timelineRef.current.querySelectorAll('.timeline-node')
      nodes.forEach((node) => {
        gsap.fromTo(node, { opacity: 0, y: 40 }, {
          opacity: 1, y: 0, duration: 0.5, ease: 'expo.out',
          scrollTrigger: { trigger: node, start: 'top 85%' },
        })
      })
    },
    { scope: timelineRef }
  )

  return (
    <section className="bg-light-surface section-padding">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-12">
          <h2 className="font-teko font-semibold text-[36px] lg:text-[64px] uppercase text-black">
            赛事日程
          </h2>
          <p className="font-inter text-[18px] text-[#7E7D85] mt-2">
            2026年6月11日—7月19日 &middot; 42天巅峰对决
          </p>
        </div>

        <div ref={timelineRef} className="relative">
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[3px] bg-brand-gol-500 -translate-x-1/2 origin-top"
            ref={timelineLineRef}
            style={{ backgroundColor: '#F5B82E', transform: 'scaleY(0)' }}
          />

          <div className="space-y-8 lg:space-y-12">
            {TIMELINE.map((node, i) => {
              const isLeft = node.side === 'left'
              return (
                <div
                  key={i}
                  className={cn('timeline-node relative flex items-start', isLeft ? 'md:flex-row' : 'md:flex-row-reverse')}
                >
                  <div className="ml-12 md:ml-0 md:w-[45%] bg-white rounded-lg p-6 shadow-[0_4px_16px_rgba(0,0,0,0.08)] border border-[#E5E7EB]">
                    <span className="font-inter font-semibold text-[13px] uppercase text-brand-gold">{node.date}</span>
                    <h4 className="font-teko font-semibold text-[22px] text-black mt-1">{node.phase}</h4>
                    <p className="font-inter text-[14px] text-[#7E7D85] mt-1">{node.desc}</p>
                  </div>

                  <div
                    className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full border-[3px] border-white z-10 -translate-x-1/2"
                    style={{ backgroundColor: '#F5B82E', top: '24px' }}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
