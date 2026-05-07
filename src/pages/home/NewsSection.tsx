import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { NEWS_TICKER, NEWS_CARDS } from './data'

export default function NewsSection() {
  const newsRef = useRef<HTMLDivElement>(null)
  const tickerItems = [...NEWS_TICKER, ...NEWS_TICKER]

  useGSAP(
    () => {
      if (!newsRef.current) return

      gsap.fromTo('.news-card', { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'expo.out',
        scrollTrigger: { trigger: '.news-grid', start: 'top 85%' },
      })
    },
    { scope: newsRef }
  )

  return (
    <section ref={newsRef} className="bg-dark-surface py-12">
      {/* Ticker Band — pauses on hover */}
      <div
        className="w-full overflow-hidden border-t border-b py-3 group/ticker"
        style={{
          backgroundColor: 'rgba(245, 184, 46, 0.1)',
          borderColor: 'rgba(245, 184, 46, 0.3)',
        }}
      >
        <div className="flex animate-ticker-scroll whitespace-nowrap group-hover/ticker:[animation-play-state:paused]">
          {tickerItems.map((item, i) => (
            <span
              key={i}
              className="font-inter font-medium text-[14px] text-brand-gold mx-8 shrink-0"
            >
              {i % NEWS_TICKER.length === 0 && <span className="mr-2">&#9889;</span>}
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* News Cards */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 mt-8">
        <div className="news-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {NEWS_CARDS.map((news, i) => (
            <div
              key={i}
              className="news-card glass-card p-5 cursor-pointer group/card"
            >
              <span
                className="inline-block font-teko font-semibold text-[12px] px-2.5 py-0.5 rounded mb-3"
                style={{ backgroundColor: news.catColor + '33', color: news.catColor }}
              >
                {news.category}
              </span>
              <h4 className="font-inter font-semibold text-[16px] text-white leading-snug mb-3 group-hover/card:text-brand-gold transition-colors duration-300 line-clamp-2">
                {news.headline}
              </h4>
              <span className="font-inter text-[12px] text-text-muted">{news.time}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
