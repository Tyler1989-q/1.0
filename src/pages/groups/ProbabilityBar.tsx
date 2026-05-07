import { useRef, useEffect } from 'react'
import gsap from 'gsap'

interface ProbabilityBarProps {
  value: number
  color: string
  isTop2: boolean
  delay?: number
}

export default function ProbabilityBar({ value, color, isTop2, delay = 0 }: ProbabilityBarProps) {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!barRef.current) return
    const el = barRef.current
    gsap.fromTo(el, { width: '0%' }, {
      width: `${value}%`,
      duration: 0.8,
      delay,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    })
  }, [value, delay])

  return (
    <div className="flex items-center gap-3 w-full">
      <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
        <div
          ref={barRef}
          className="h-full rounded-full"
          style={{
            background: isTop2 ? `linear-gradient(90deg, ${color}, ${color}dd)` : color,
            boxShadow: isTop2 ? `0 0 12px ${color}66` : 'none',
            width: '0%',
          }}
        />
      </div>
      <span className="font-teko font-semibold text-base text-white min-w-[40px] text-right">{value}%</span>
    </div>
  )
}
