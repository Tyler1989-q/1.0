import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import type { BracketMatch } from './data';
import { TEAM_FLAGS, TEAM_GROUPS, GROUP_COLORS, generateMatchAnalysis } from './data';

interface MatchDetailModalProps {
  match: BracketMatch;
  onClose: () => void;
}

function getTeamGroupColor(teamName: string): string {
  const group = TEAM_GROUPS[teamName];
  return group ? GROUP_COLORS[group] : 'rgba(255,255,255,0.3)';
}

export default function MatchDetailModal({ match, onClose }: MatchDetailModalProps) {
  const analysis = generateMatchAnalysis(match.teamA.name, match.teamB.name);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0"
          style={{ background: 'rgba(0,0,0,0.7)' }}
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        {/* Modal */}
        <motion.div
          className="relative w-full max-w-[700px] max-h-[85vh] overflow-y-auto no-scrollbar rounded-2xl p-6 md:p-8"
          style={{
            background: 'rgba(15, 11, 26, 0.85)',
            backdropFilter: 'blur(20px)',
            border: '1px solid var(--glass-border)',
          }}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-text-muted hover:text-white transition-colors duration-200 z-10"
          >
            <X size={24} />
          </button>

          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <span className="text-[28px] md:text-[36px]">{TEAM_FLAGS[match.teamA.name] || '🏳'}</span>
              <span className="font-teko font-semibold text-[22px] md:text-[24px] text-white">{match.teamA.name}</span>
              <span className="font-teko font-semibold text-[18px] text-text-muted mx-1">VS</span>
              <span className="text-[28px] md:text-[36px]">{TEAM_FLAGS[match.teamB.name] || '🏳'}</span>
              <span className="font-teko font-semibold text-[22px] md:text-[24px] text-white">{match.teamB.name}</span>
            </div>
            <span
              className="inline-block font-inter font-medium text-[12px] uppercase tracking-wider px-3 py-1 rounded-full"
              style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--text-muted)' }}
            >
              {match.round}
            </span>
          </div>

          {/* Predicted Score */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="font-teko font-bold text-[48px] md:text-[56px]" style={{ color: 'var(--brand-gold)' }}>
              {analysis.predictedScoreA} - {analysis.predictedScoreB}
            </div>
            <p className="font-inter text-[14px] text-text-muted mt-1">
              预测信心度: {analysis.confidence}%
            </p>
          </motion.div>

          {/* Win Probability Bars */}
          <motion.div
            className="mb-8 space-y-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-inter font-semibold text-[13px] uppercase text-text-muted tracking-wider mb-3">
              获胜概率
            </h4>
            {/* Team A Win */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-inter text-[13px] text-white">{match.teamA.name} 获胜</span>
                <span className="font-teko font-semibold text-[14px]" style={{ color: getTeamGroupColor(match.teamA.name) }}>
                  {analysis.winProbA}%
                </span>
              </div>
              <div className="h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: getTeamGroupColor(match.teamA.name) }}
                  initial={{ width: 0 }}
                  animate={{ width: `${analysis.winProbA}%` }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                />
              </div>
            </div>
            {/* Draw */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-inter text-[13px] text-white">平局</span>
                <span className="font-teko font-semibold text-[14px] text-text-muted">{analysis.drawProb}%</span>
              </div>
              <div className="h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: 'var(--text-muted)' }}
                  initial={{ width: 0 }}
                  animate={{ width: `${analysis.drawProb}%` }}
                  transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                />
              </div>
            </div>
            {/* Team B Win */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-inter text-[13px] text-white">{match.teamB.name} 获胜</span>
                <span className="font-teko font-semibold text-[14px]" style={{ color: getTeamGroupColor(match.teamB.name) }}>
                  {analysis.winProbB}%
                </span>
              </div>
              <div className="h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: getTeamGroupColor(match.teamB.name) }}
                  initial={{ width: 0 }}
                  animate={{ width: `${analysis.winProbB}%` }}
                  transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                />
              </div>
            </div>
          </motion.div>

          {/* Key Factors */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-inter font-semibold text-[13px] uppercase text-text-muted tracking-wider mb-3">
              关键因素
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {analysis.factors.map((factor, i) => (
                <motion.div
                  key={i}
                  className="rounded-lg p-3"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)' }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + i * 0.05 }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: i % 2 === 0 ? getTeamGroupColor(match.teamA.name) : getTeamGroupColor(match.teamB.name) }}
                    />
                    <span className="font-inter font-medium text-[12px] text-text-muted uppercase tracking-wider">
                      {factor.label}
                    </span>
                  </div>
                  <p className="font-inter text-[13px] text-text-secondary">{factor.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Predicted Goal Stats */}
          <motion.div
            className="grid grid-cols-3 gap-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="text-center rounded-lg p-4" style={{ background: 'rgba(255,255,255,0.05)' }}>
              <span className="font-teko font-bold text-[32px] md:text-[36px] text-white">{analysis.totalGoals}</span>
              <p className="font-inter text-[12px] text-text-muted mt-1">总进球预测</p>
            </div>
            <div className="text-center rounded-lg p-4" style={{ background: 'rgba(255,255,255,0.05)' }}>
              <span className="font-teko font-bold text-[32px] md:text-[36px] text-white">{analysis.bothScoreProb}%</span>
              <p className="font-inter text-[12px] text-text-muted mt-1">双方进球概率</p>
            </div>
            <div className="text-center rounded-lg p-4" style={{ background: 'rgba(255,255,255,0.05)' }}>
              <span className="font-teko font-bold text-[32px] md:text-[36px] text-white">{analysis.corners}</span>
              <p className="font-inter text-[12px] text-text-muted mt-1">角球数预测</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
