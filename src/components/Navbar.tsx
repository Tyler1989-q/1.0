import { useState, useEffect, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { label: '概览', path: '/' },
  { label: '小组分析', path: '/groups' },
  { label: '夺冠预测', path: '/predictions' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 80)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
        style={{
          background: scrolled ? 'rgba(30, 58, 95, 0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          height: '72px',
        }}
      >
        <div className="mx-auto flex items-center justify-between h-full px-6 lg:px-10 max-w-[1400px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5">
              <div className="w-8 h-8 rounded-full bg-brand-gold flex items-center justify-center">
                <span className="font-teko font-bold text-brand-blue text-lg leading-none">26</span>
              </div>
              <span className="font-teko font-semibold text-white text-xl tracking-wide hidden sm:block">
                FIFA WORLD CUP 2026
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative font-inter font-medium text-sm uppercase tracking-[0.5px] text-white hover:text-brand-gold transition-colors duration-300 py-2"
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-gold" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Desktop CTA */}
          <Link
            to="/predictions"
            className="hidden md:block btn-primary py-2.5 px-6 text-sm"
          >
            夺冠预测
          </Link>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5"
            aria-label="Toggle menu"
          >
            <span
              className="block w-6 h-0.5 bg-brand-gold transition-all duration-300"
              style={{
                transform: mobileOpen ? 'rotate(45deg) translateY(4px)' : 'none',
              }}
            />
            <span
              className="block w-6 h-0.5 bg-brand-gold transition-all duration-300"
              style={{
                transform: mobileOpen ? 'rotate(-45deg) translateY(-4px)' : 'none',
                opacity: mobileOpen ? 1 : 1,
              }}
            />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-dark-surface flex flex-col items-center justify-center gap-8 md:hidden">
          {navLinks.map((link, i) => (
            <Link
              key={link.path}
              to={link.path}
              className="font-teko font-semibold text-4xl uppercase text-white hover:text-brand-gold transition-colors duration-300"
              style={{
                animationDelay: `${i * 0.1}s`,
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/predictions"
            className="btn-primary mt-4"
          >
            夺冠预测
          </Link>
        </div>
      )}
    </>
  )
}
