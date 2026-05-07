import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Crown, ArrowUpDown } from 'lucide-react';
import { WINNER_ODDS, TEAM_FLAGS } from './data';


const top3 = WINNER_ODDS.slice(0, 3);
const restTeams = WINNER_ODDS.slice(3);

type SortKey = 'rank' | 'impliedPercent' | 'fifaRank';

const podiumConfig = [
  { rank: 2, data: top3[1], border: '1px solid rgba(192,192,192,0.5)', color: '#C0C0C0', height: '320px' },
  { rank: 1, data: top3[0], border: '2px solid var(--brand-gold)', color: '#F5B82E', height: '380px' },
  { rank: 3, data: top3[2], border: '1px solid rgba(205,127,50,0.5)', color: '#CD7F32', height: '320px' },
];

export default function WinnerOdds() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [sortKey, setSortKey] = useState<SortKey>('rank');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const sortedTeams = [...restTeams].sort((a, b) => {
    const dir = sortDir === 'asc' ? 1 : -1;
    if (sortKey === 'rank') return (a.rank - b.rank) * dir;
    if (sortKey === 'impliedPercent') return (a.impliedPercent - b.impliedPercent) * dir;
    return (a.fifaRank - b.fifaRank) * dir;
  });

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  useGSAP(() => {
    if (!sectionRef.current) return;

    // Podium cards animation
    const podiumCards = gsap.utils.toArray('.podium-card') as HTMLElement[];
    podiumCards.forEach((card, i) => {
      gsap.from(card, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        delay: i === 1 ? 0 : 0.2, // Center card first
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });

    // Gold glow pulse on #1
    gsap.to('.podium-card-1', {
      boxShadow: '0 0 48px rgba(245,184,46,0.4)',
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    // Table rows
    gsap.from('.odds-table-row', {
      x: -20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.04,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.odds-table',
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });

    // Probability bars
    gsap.from('.odds-prob-bar', {
      width: 0,
      duration: 0.8,
      stagger: 0.04,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.odds-table',
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="w-full py-20" style={{ background: 'var(--brand-blue)' }}>
      <div className="max-w-[1000px] mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-teko font-semibold uppercase text-white leading-tight tracking-[-1.5px]"
            style={{ fontSize: 'clamp(36px, 5vw, 52px)' }}
          >
            夺冠赔率排行
          </h2>
          <p className="font-inter text-[14px] text-text-muted mt-2">
            根据多家博彩公司赔率综合计算
          </p>
        </div>

        {/* Podium */}
        <div className="flex items-end justify-center gap-4 md:gap-6 mb-16">
          {podiumConfig.map((p) => (
            <div
              key={p.rank}
              className={`podium-card podium-card-${p.rank} flex flex-col items-center justify-center rounded-xl p-6 md:p-8 w-[140px] md:w-[240px] lg:w-[280px]`}
              style={{
                height: p.height,
                border: p.border,
                background: 'var(--glass-base)',
                backdropFilter: 'blur(10px)',
                order: p.rank === 1 ? 1 : p.rank === 2 ? 0 : 2,
                boxShadow: p.rank === 1 ? '0 0 32px rgba(245,184,46,0.3)' : 'none',
              }}
            >
              {p.rank === 1 && (
                <Crown className="w-8 h-8 mb-3" style={{ color: 'var(--brand-gold)' }} />
              )}
              <span className="font-teko font-bold text-[48px] leading-none mb-2" style={{ color: p.color }}>
                #{p.rank}
              </span>
              <span className="text-[36px] md:text-[48px] leading-none mb-2">
                {TEAM_FLAGS[p.data.name] || '🏳'}
              </span>
              <span className="font-teko font-semibold text-[20px] md:text-[24px] text-white mb-2">
                {p.data.name}
              </span>
              <span className="font-teko font-bold text-[28px] md:text-[36px]" style={{ color: p.rank === 1 ? 'var(--brand-gold)' : 'var(--white)' }}>
                {p.data.odds}
              </span>
              <span className="font-inter text-[14px] text-text-muted mt-1">
                隐含概率 {p.data.impliedPercent}%
              </span>
              <span className="font-inter text-[13px] text-text-secondary mt-2">
                FIFA排名 #{p.data.fifaRank}
              </span>
            </div>
          ))}
        </div>

        {/* Full Odds Table */}
        <div className="odds-table glass-card overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-2 px-4 md:px-6 py-3 border-b border-border-dark">
            <div className="col-span-1 flex items-center gap-1 cursor-pointer" onClick={() => handleSort('rank')}>
              <span className="font-inter font-semibold text-[12px] uppercase text-text-muted">排名</span>
              <ArrowUpDown size={10} className="text-text-muted" />
            </div>
            <div className="col-span-3 md:col-span-2">
              <span className="font-inter font-semibold text-[12px] uppercase text-text-muted">球队</span>
            </div>
            <div className="col-span-2">
              <span className="font-inter font-semibold text-[12px] uppercase text-text-muted">赔率</span>
            </div>
            <div className="col-span-4 md:col-span-3 flex items-center gap-1 cursor-pointer" onClick={() => handleSort('impliedPercent')}>
              <span className="font-inter font-semibold text-[12px] uppercase text-text-muted">隐含概率</span>
              <ArrowUpDown size={10} className="text-text-muted" />
            </div>
            <div className="col-span-1 hidden md:flex items-center gap-1 cursor-pointer" onClick={() => handleSort('fifaRank')}>
              <span className="font-inter font-semibold text-[12px] uppercase text-text-muted">FIFA</span>
              <ArrowUpDown size={10} className="text-text-muted" />
            </div>
            <div className="col-span-2 hidden md:block">
              <span className="font-inter font-semibold text-[12px] uppercase text-text-muted">关键优势</span>
            </div>
          </div>

          {/* Table Rows */}
          {sortedTeams.map((team, i) => (
            <div
              key={team.rank}
              className="odds-table-row grid grid-cols-12 gap-2 px-4 md:px-6 py-3 items-center transition-colors duration-200 hover:bg-white/5"
              style={{ background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent' }}
            >
              <div className="col-span-1">
                <span className="font-teko font-bold text-[18px] text-text-secondary">{team.rank}</span>
              </div>
              <div className="col-span-3 md:col-span-2 flex items-center gap-2">
                <span className="text-[20px]">{TEAM_FLAGS[team.name] || '🏳'}</span>
                <span className="font-inter font-medium text-[14px] text-white">{team.name}</span>
              </div>
              <div className="col-span-2">
                <span className="font-teko font-bold text-[18px] text-white">{team.odds}</span>
              </div>
              <div className="col-span-4 md:col-span-3">
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                    <div
                      className="odds-prob-bar h-full rounded-full"
                      style={{
                        width: `${(team.impliedPercent / 16.7) * 100}%`,
                        background: team.rank <= 5 ? 'var(--brand-gold)' : 'rgba(255,255,255,0.4)',
                      }}
                    />
                  </div>
                  <span className="font-inter text-[12px] text-text-secondary w-[44px] text-right">{team.impliedPercent}%</span>
                </div>
              </div>
              <div className="col-span-1 hidden md:block">
                <span className="font-inter text-[13px] text-text-muted">#{team.fifaRank}</span>
              </div>
              <div className="col-span-2 hidden md:block">
                <span className="font-inter text-[13px] text-text-secondary">{team.keyAdvantage}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
