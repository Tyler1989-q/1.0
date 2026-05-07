import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { cn } from '@/lib/utils'
import { STORIES } from './data'

export default function Storylines() {
  const storySectionRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!storySectionRef.current) return

      gsap.fromTo('.stories-header', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.6, ease: 'expo.out',
        scrollTrigger: { trigger: storySectionRef.current, start: 'top 80%' },
      })

      const cards = storySectionRef.current.querySelectorAll('.story-card')
      cards.forEach((card) => {
        const isLeft = !card.classList.contains('story-right')
        gsap.fromTo(card, { opacity: 0, x: isLeft ? -60 : 60 }, {
          opacity: 1, x: 0, duration: 0.7, ease: 'expo.out',
          scrollTrigger: { trigger: card, start: 'top 80%' },
        })
      })
    },
    { scope: storySectionRef }
  )

  return (
    <section ref={storySectionRef} className="bg-brand-blue section-padding">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="stories-header text-center mb-12">
          <h2 className="font-teko font-semibold text-[36px] lg:text-[64px] uppercase text-white">
            赛场内外的焦点故事
          </h2>
          <p className="font-inter text-[18px] text-text-secondary mt-2">
            2026年世界杯的七大核心看点
          </p>
        </div>

        <div className="space-y-6">
          {STORIES.map((story, i) => {
            const isEven = i % 2 === 1
            return (
              <div
                key={story.num}
                className={cn(
                  'story-card relative flex flex-col md:flex-row gap-6 lg:gap-10 items-center p-4 lg:p-6 rounded-xl',
                  isEven && 'md:flex-row-reverse',
                  story.gradient ? 'bg-gradient-to-br from-brand-blue via-[#1a3050] to-brand-blue' : ''
                )}
                style={!story.gradient ? { borderBottom: '1px solid var(--border-dark)' } : {}}
              >
                {story.image ? (
                  <div className="w-full md:w-[45%] shrink-0">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full aspect-[4/3] object-cover rounded-xl"
                      loading="lazy"
                    />
                  </div>
                ) : story.gradient ? (
                  <div className="w-full md:w-[45%] shrink-0 aspect-[4/3] rounded-xl bg-gradient-to-br from-brand-gold/20 via-brand-red/20 to-brand-blue flex items-center justify-center">
                    <span className="font-teko font-bold text-[80px] lg:text-[120px] text-white/10">48</span>
                  </div>
                ) : null}

                <div className="relative flex-1 w-full">
                  <span className="absolute -top-2 right-0 font-teko font-bold text-[48px] text-brand-gold opacity-30 leading-none select-none">
                    {story.num}
                  </span>
                  <h3 className="font-teko font-semibold text-[24px] lg:text-[28px] text-white mb-3 relative">
                    {story.title}
                  </h3>
                  <p className="font-inter text-[15px] text-text-secondary leading-relaxed max-w-[500px] relative">
                    {story.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
