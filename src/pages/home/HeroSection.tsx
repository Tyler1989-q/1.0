import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ChevronDown } from 'lucide-react'

const TITLE_TEXT = 'UNITED WE PLAY'

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)
  const heroContentRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!heroRef.current || !heroContentRef.current) return

      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: '+=50%',
        pin: true,
        pinSpacing: true,
      })

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })

      tl.fromTo('.hero-eyebrow', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, 0.3)
      tl.fromTo('.hero-title-char', { opacity: 0, y: 60, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.04 }, 0.5)
      tl.fromTo('.hero-subtitle', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6 }, 1.2)
      tl.fromTo('.hero-cta', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, 1.5)
      tl.fromTo('.hero-scroll', { opacity: 0 }, { opacity: 1, duration: 0.5 }, 2.0)

      return () => { tl.kill() }
    },
    { scope: heroRef }
  )

  const titleChars = TITLE_TEXT.split('').map((char, i) => (
    <span
      key={i}
      className="hero-title-char inline-block"
      style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
    >
      {char === ' ' ? '\u00A0' : char}
    </span>
  ))

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
        poster="/stadium-bg.jpg"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      <div
        className="absolute inset-0"
        style={{
          zIndex: 1,
          background: 'linear-gradient(to bottom, rgba(30, 58, 95, 0.3), rgba(15, 11, 26, 0.8))',
        }}
      />

      <div
        ref={heroContentRef}
        className="relative text-center px-6"
        style={{ zIndex: 10 }}
      >
        <p className="hero-eyebrow opacity-0 font-inter font-medium text-[13px] uppercase tracking-[3px] text-brand-gold mb-4">
          2026 FIFA WORLD CUP — USA &middot; CANADA &middot; MEXICO
        </p>

        <h1
          className="font-teko font-bold text-[80px] lg:text-[148px] uppercase text-white leading-none"
          style={{ textShadow: '0 4px 32px rgba(0,0,0,0.5)', letterSpacing: '-4px' }}
        >
          {titleChars}
        </h1>

        <p className="hero-subtitle opacity-0 font-inter text-[16px] lg:text-[18px] text-text-secondary max-w-[560px] mx-auto mt-4">
          48支球队 &middot; 12个小组 &middot; 104场比赛 &middot; 一个冠军
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <Link to="/groups" className="hero-cta opacity-0 btn-primary">
            探索小组赛
          </Link>
          <Link to="/predictions" className="hero-cta opacity-0 btn-secondary">
            夺冠预测
          </Link>
        </div>
      </div>

      <div
        className="hero-scroll opacity-0 absolute bottom-8 left-1/2 -translate-x-1/2"
        style={{ zIndex: 10 }}
      >
        <ChevronDown className="w-6 h-6 text-brand-gold animate-chevron-pulse" />
      </div>
    </section>
  )
}
