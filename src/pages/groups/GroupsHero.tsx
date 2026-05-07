import { useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { groups } from '@/components/groups/groupData'

export default function GroupsHero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const badgesRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!heroRef.current) return

    if (titleRef.current) {
      gsap.fromTo(titleRef.current, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 1, ease: 'expo.out', delay: 0.2
      })
    }
    if (subtitleRef.current) {
      gsap.fromTo(subtitleRef.current, { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.7, ease: 'expo.out', delay: 0.6
      })
    }
    if (badgesRef.current) {
      const badges = badgesRef.current.children
      gsap.fromTo(badges, { opacity: 0, scale: 0 }, {
        opacity: 1, scale: 1, duration: 0.4, stagger: 0.04,
        ease: 'back.out(1.7)', delay: 0.8,
      })
    }
  }, { scope: heroRef })

  // CSS particles instead of Canvas for better performance & no memory leak
  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: Math.random() * 10,
    duration: 8 + Math.random() * 12,
    size: 2 + Math.random() * 3,
    color: groups[Math.floor(Math.random() * groups.length)].color,
  }))

  const scrollToGroup = useCallback((letter: string) => {
    const el = document.getElementById(`group-${letter}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative w-full overflow-hidden flex flex-col items-center justify-center text-center"
      style={{
        minHeight: '60vh',
        paddingTop: '120px',
        paddingBottom: '64px',
        background: '#1E3A5F',
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 30% 50%, rgba(245, 184, 46, 0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(226, 43, 74, 0.06) 0%, transparent 60%)',
        }}
      />

      {/* CSS Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            opacity: 0.25,
            animation: `floatParticle ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Link to="/" className="font-inter text-[13px] text-text-muted hover:text-white transition-colors">
            首页
          </Link>
          <span className="text-text-muted">/</span>
          <span className="font-inter text-[13px] text-text-muted">小组分析</span>
        </div>

        <h1
          ref={titleRef}
          className="font-teko font-bold text-5xl sm:text-6xl lg:text-[88px] text-white uppercase leading-none tracking-tight"
        >
          12个小组深度分析
        </h1>

        <p
          ref={subtitleRef}
          className="font-inter text-base lg:text-lg text-text-secondary mt-3 max-w-xl mx-auto"
        >
          逐组拆解阵容实力、历史交锋与出线概率
        </p>

        <div ref={badgesRef} className="flex items-center justify-center gap-2 mt-8 flex-wrap">
          {groups.map(g => (
            <button
              key={g.letter}
              onClick={() => scrollToGroup(g.letter)}
              className="w-9 h-9 lg:w-10 lg:h-10 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-brand-gold"
              style={{ background: g.color }}
              title={`${g.letter}组`}
            >
              <span className="font-teko font-bold text-sm lg:text-base text-white">{g.letter}</span>
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes floatParticle {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: 0.25; }
          90% { opacity: 0.25; }
          100% { transform: translateY(-100px) translateX(20px); opacity: 0; }
        }
      `}</style>
    </section>
  )
}
