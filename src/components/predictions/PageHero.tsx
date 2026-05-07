import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';


export default function PageHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Title entrance
    gsap.from('.hero-title-char', {
      y: 60,
      opacity: 0,
      duration: 0.5,
      stagger: 0.04,
      ease: 'expo.out',
      delay: 0.2,
    });

    // Subtitle entrance
    gsap.from('.hero-subtitle', {
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: 'expo.out',
      delay: 0.6,
    });

    // Stat pills entrance
    gsap.from('.hero-stat-pill', {
      scale: 0.9,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: 'back.out(1.7)',
      delay: 0.8,
    });

    // Breadcrumb entrance
    gsap.from('.hero-breadcrumb', {
      y: 20,
      opacity: 0,
      duration: 0.5,
      ease: 'expo.out',
      delay: 0.1,
    });
  }, { scope: containerRef });

  // Generate particles
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: Math.random() * 15,
    duration: 10 + Math.random() * 10,
    size: 2 + Math.random() * 2,
  }));

  const titleChars = '预测你的冠军'.split('');

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[55vh] flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, rgba(15,11,26,0.9) 0%, rgba(15,11,26,0.95) 100%)',
        paddingTop: '72px',
      }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/bracket-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.15,
        }}
      />

      {/* Floating Gold Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          ref={(el) => { if (el) particlesRef.current[p.id] = el; }}
          className="absolute rounded-full pointer-events-none z-[1]"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: 'var(--brand-gold)',
            opacity: 0.3,
            animation: `floatParticle ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-[900px] mx-auto py-16">
        {/* Breadcrumb */}
        <div className="hero-breadcrumb mb-6">
          <span className="font-inter text-[13px] text-text-muted">
            <a href="#/" className="hover:text-brand-gold transition-colors duration-300">首页</a>
            {' / '}
            <span className="text-text-secondary">夺冠预测</span>
          </span>
        </div>

        {/* Title */}
        <h1 className="font-teko font-bold uppercase text-white leading-[1.1] tracking-[-2px] mb-4"
          style={{ fontSize: 'clamp(52px, 10vw, 88px)' }}
        >
          {titleChars.map((char, i) => (
            <span key={i} className="hero-title-char inline-block">
              {char}
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle font-inter text-[18px] text-text-secondary mb-8">
          完整对阵图、获胜概率与淘汰赛路径分析
        </p>

        {/* Stat Pills */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <div
            className="hero-stat-pill font-teko font-semibold text-[16px] uppercase px-5 py-2 rounded-full"
            style={{ background: 'rgba(245,184,46,0.15)', color: 'var(--brand-gold)' }}
          >
            104场比赛
          </div>
          <div
            className="hero-stat-pill font-teko font-semibold text-[16px] uppercase px-5 py-2 rounded-full text-white"
            style={{ background: 'rgba(255,255,255,0.08)' }}
          >
            48支球队
          </div>
          <div
            className="hero-stat-pill font-teko font-semibold text-[16px] uppercase px-5 py-2 rounded-full text-white"
            style={{ background: 'rgba(255,255,255,0.08)' }}
          >
            7轮淘汰赛
          </div>
        </div>
      </div>

      {/* CSS for particle animation */}
      <style>{`
        @keyframes floatParticle {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(-120px) translateX(20px);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
