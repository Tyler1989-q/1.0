import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { motion, AnimatePresence } from 'framer-motion';
import { KEY_MATCHUPS, TEAM_FLAGS, TEAM_GROUPS, GROUP_COLORS, generateMatchAnalysis } from './data';
import type { KeyMatchup } from './data';


function getTeamGroupColor(teamName: string): string {
  const group = TEAM_GROUPS[teamName];
  return group ? GROUP_COLORS[group] : 'rgba(255,255,255,0.3)';
}

interface MatchupCardProps {
  matchup: KeyMatchup;
  onClick: (matchup: KeyMatchup) => void;
}

function MatchupCard({ matchup, onClick }: MatchupCardProps) {
  const colorA = getTeamGroupColor(matchup.teamA);
  const colorB = getTeamGroupColor(matchup.teamB);

  return (
    <motion.div
      className="glass-card overflow-hidden cursor-pointer"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      onClick={() => onClick(matchup)}
    >
      {/* Top gradient strip */}
      <div
        className="h-[80px] flex items-center justify-center relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${colorA} 0%, ${colorB} 100%)`,
        }}
      >
        {/* Shimmer effect */}
        <div
          className="absolute inset-0 shimmer-overlay"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 3s linear infinite',
          }}
        />
        <span className="font-teko font-bold text-[36px] text-white relative z-10" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
          VS
        </span>
      </div>

      {/* Content */}
      <div className="p-5 md:p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="font-teko font-semibold text-[20px] text-white">
            {matchup.teamA} vs {matchup.teamB}
          </span>
        </div>

        <span
          className="inline-block font-inter font-medium text-[12px] px-3 py-1 rounded-full mb-3"
          style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--text-muted)' }}
        >
          {matchup.round}
        </span>

        <p className="font-inter text-[14px] text-text-secondary mb-3 line-clamp-2">
          {matchup.description}
        </p>

        <div className="flex items-center gap-2 mb-2">
          <span className="font-inter text-[13px] text-text-muted">预测胜者:</span>
          <span
            className="font-teko font-semibold text-[16px]"
            style={{ color: getTeamGroupColor(matchup.predictedWinner) }}
          >
            {matchup.predictedWinner} ({matchup.winProbability}%)
          </span>
        </div>

        <p className="font-inter text-[13px] text-text-muted">
          {matchup.keyStat}
        </p>
      </div>
    </motion.div>
  );
}

export default function KeyMatchups() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedMatchup, setSelectedMatchup] = useState<KeyMatchup | null>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    gsap.from('.matchup-card', {
      y: 40,
      scale: 0.97,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.matchups-grid',
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="w-full py-20" style={{ background: 'var(--dark-surface)' }}>
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-teko font-semibold uppercase text-white leading-tight tracking-[-1.5px]"
            style={{ fontSize: 'clamp(36px, 5vw, 52px)' }}
          >
            最值得关注的对决
          </h2>
          <p className="font-inter text-[14px] text-text-muted mt-2">
            从小组赛到决赛，不容错过的焦点大战
          </p>
        </div>

        {/* Matchups Grid */}
        <div className="matchups-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {KEY_MATCHUPS.map((matchup) => (
            <div key={matchup.id} className="matchup-card">
              <MatchupCard matchup={matchup} onClick={setSelectedMatchup} />
            </div>
          ))}
        </div>
      </div>

      {/* Matchup Detail Modal */}
      <AnimatePresence>
        {selectedMatchup && (
          <MatchupModal matchup={selectedMatchup} onClose={() => setSelectedMatchup(null)} />
        )}
      </AnimatePresence>

      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
}

// Matchup Modal Component
function MatchupModal({ matchup, onClose }: { matchup: KeyMatchup; onClose: () => void }) {
  const analysis = generateMatchAnalysis(matchup.teamA, matchup.teamB);
  const colorA = getTeamGroupColor(matchup.teamA);
  const colorB = getTeamGroupColor(matchup.teamB);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="absolute inset-0"
        style={{ background: 'rgba(0,0,0,0.7)' }}
        onClick={onClose}
      />
      <motion.div
        className="relative w-full max-w-[600px] rounded-2xl p-6 md:p-8 overflow-y-auto max-h-[85vh]"
        style={{
          background: 'rgba(15, 11, 26, 0.9)',
          backdropFilter: 'blur(20px)',
          border: '1px solid var(--glass-border)',
        }}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-text-muted hover:text-white transition-colors z-10"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        {/* Match Title */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[32px]">{TEAM_FLAGS[matchup.teamA]}</span>
            <span className="font-teko font-bold text-[24px] text-white">{matchup.teamA}</span>
            <span className="font-teko font-semibold text-[18px] text-text-muted">VS</span>
            <span className="text-[32px]">{TEAM_FLAGS[matchup.teamB]}</span>
            <span className="font-teko font-bold text-[24px] text-white">{matchup.teamB}</span>
          </div>
          <span className="font-inter text-[12px] text-text-muted uppercase tracking-wider">{matchup.round}</span>
        </div>

        {/* Tagline */}
        <div className="text-center mb-6">
          <span className="font-teko font-semibold text-[18px] text-brand-gold">{matchup.tagline}</span>
        </div>

        {/* Predicted Score */}
        <div className="text-center mb-6">
          <span className="font-teko font-bold text-[48px] text-brand-gold">
            {analysis.predictedScoreA} - {analysis.predictedScoreB}
          </span>
        </div>

        {/* Win Probabilities */}
        <div className="space-y-3 mb-6">
          <div>
            <div className="flex justify-between mb-1">
              <span className="font-inter text-[13px] text-white">{matchup.teamA} 获胜</span>
              <span className="font-teko font-semibold text-[14px]" style={{ color: colorA }}>{analysis.winProbA}%</span>
            </div>
            <div className="h-2.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <motion.div className="h-full rounded-full" style={{ background: colorA }}
                initial={{ width: 0 }} animate={{ width: `${analysis.winProbA}%` }} transition={{ duration: 0.8 }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="font-inter text-[13px] text-white">平局</span>
              <span className="font-teko font-semibold text-[14px] text-text-muted">{analysis.drawProb}%</span>
            </div>
            <div className="h-2.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <motion.div className="h-full rounded-full" style={{ background: 'var(--text-muted)' }}
                initial={{ width: 0 }} animate={{ width: `${analysis.drawProb}%` }} transition={{ duration: 0.8, delay: 0.1 }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="font-inter text-[13px] text-white">{matchup.teamB} 获胜</span>
              <span className="font-teko font-semibold text-[14px]" style={{ color: colorB }}>{analysis.winProbB}%</span>
            </div>
            <div className="h-2.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <motion.div className="h-full rounded-full" style={{ background: colorB }}
                initial={{ width: 0 }} animate={{ width: `${analysis.winProbB}%` }} transition={{ duration: 0.8, delay: 0.2 }} />
            </div>
          </div>
        </div>

        {/* Key Factors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
          {analysis.factors.map((factor, i) => (
            <div key={i} className="rounded-lg p-3" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)' }}>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full" style={{ background: i % 2 === 0 ? colorA : colorB }} />
                <span className="font-inter font-medium text-[12px] text-text-muted uppercase">{factor.label}</span>
              </div>
              <p className="font-inter text-[13px] text-text-secondary">{factor.value}</p>
            </div>
          ))}
        </div>

        <p className="font-inter text-[14px] text-text-secondary">{matchup.description}</p>
      </motion.div>
    </motion.div>
  );
}
