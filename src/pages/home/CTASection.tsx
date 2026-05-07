import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

export default function CTASection() {
  const ctaRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!ctaRef.current) return

      gsap.fromTo('.cta-title', { opacity: 0, y: 50, scale: 0.95 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'expo.out',
        scrollTrigger: { trigger: ctaRef.current, start: 'top 75%' },
      })

      gsap.fromTo('.cta-desc', { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.6, delay: 0.2, ease: 'expo.out',
        scrollTrigger: { trigger: ctaRef.current, start: 'top 75%' },
      })

      gsap.fromTo('.cta-btn', { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.5, delay: 0.4, ease: 'expo.out',
        scrollTrigger: { trigger: ctaRef.current, start: 'top 75%' },
      })
    },
    { scope: ctaRef }
  )

  return (
    <section
      ref={ctaRef}
      className="relative py-[80px] lg:py-[128px]"
      style={{
        backgroundImage: 'url(/cta-stadium.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(15, 11, 26, 0.75)' }} />

      <div className="relative max-w-[600px] mx-auto px-6 text-center">
        <h2 className="cta-title font-teko font-bold text-[40px] lg:text-[64px] uppercase text-white">
          预测你的冠军之路
        </h2>
        <p className="cta-desc font-inter text-[18px] text-text-secondary mt-4">
          查看完整淘汰赛对阵图，探索每场比赛的获胜概率，预测你心中的冠军归属。
        </p>
        <Link to="/predictions" className="cta-btn inline-block mt-10 btn-primary text-lg px-12 py-4">
          查看对阵图
        </Link>
        <div className="mt-4">
          <Link to="/groups" className="font-inter text-brand-gold hover:underline transition-all duration-300">
            深入了解各小组
          </Link>
        </div>
      </div>
    </section>
  )
}
