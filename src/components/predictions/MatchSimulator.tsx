import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ChevronDown, Swords } from 'lucide-react';
import { ALL_TEAMS, TEAM_FLAGS, TEAM_GROUPS, GROUP_COLORS, generateMatchAnalysis } from './data';


function getTeamGroupColor(teamName: string): string {
  const group = TEAM_GROUPS[teamName];
  return group ? GROUP_COLORS[group] : 'rgba(255,255,255,0.3)';
}

interface TeamSelectorProps {
  label: string;
  selected: string;
  onSelect: (team: string) => void;
}

function TeamSelector({ label, selected, onSelect }: TeamSelectorProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <label className="block font-inter text-[12px] uppercase text-text-muted tracking-wider mb-2">
        {label}
      </label>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-3 w-[200px] px-4 py-3 rounded-lg text-left transition-all duration-200 hover:border-white/30"
        style={{
          background: 'var(--glass-base)',
          border: '1px solid var(--glass-border)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <span className="text-[24px]">{TEAM_FLAGS[selected] || '🏳'}</span>
        <span className="font-inter font-medium text-[14px] text-white flex-1">{selected}</span>
        <ChevronDown size={16} className="text-text-muted" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-[60]" onClick={() => setOpen(false)} />
            <motion.div
              className="absolute top-full left-0 mt-2 w-[200px] max-h-[300px] overflow-y-auto no-scrollbar rounded-lg z-[70]"
              style={{
                background: 'rgba(15, 11, 26, 0.95)',
                border: '1px solid var(--glass-border)',
                backdropFilter: 'blur(10px)',
              }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {ALL_TEAMS.map((team) => (
                <button
                  key={team}
                  className="flex items-center gap-3 w-full px-4 py-2.5 text-left transition-colors duration-150 hover:bg-white/10"
                  onClick={() => {
                    onSelect(team);
                    setOpen(false);
                  }}
                >
                  <span className="text-[18px]">{TEAM_FLAGS[team] || '🏳'}</span>
                  <span className="font-inter text-[13px] text-white">{team}</span>
                  <span
                    className="ml-auto w-2 h-2 rounded-full"
                    style={{ background: getTeamGroupColor(team) }}
                  />
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function MatchSimulator() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [teamA, setTeamA] = useState('法国');
  const [teamB, setTeamB] = useState('巴西');
  const [showResult, setShowResult] = useState(true);

  const analysis = generateMatchAnalysis(teamA, teamB);

  useGSAP(() => {
    if (!sectionRef.current) return;

    gsap.from('.simulator-header', {
      y: 40,
      opacity: 0,
      duration: 0.6,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });
  }, { scope: sectionRef });

  const handleSimulate = () => {
    setShowResult(false);
    setTimeout(() => setShowResult(true), 100);
  };

  return (
    <section ref={sectionRef} className="w-full py-20" style={{ background: 'var(--brand-blue)' }}>
      <div className="max-w-[900px] mx-auto px-6">
        {/* Section Header */}
        <div className="simulator-header text-center mb-10">
          <h2 className="font-teko font-semibold uppercase text-white leading-tight tracking-[-1.5px]"
            style={{ fontSize: 'clamp(36px, 5vw, 52px)' }}
          >
            比赛预测分析
          </h2>
          <p className="font-inter text-[14px] text-text-muted mt-2">
            选择两支球队，查看AI预测的比赛结果
          </p>
        </div>

        {/* Match Selector */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 mb-10">
          <TeamSelector label="主队" selected={teamA} onSelect={setTeamA} />

          <div className="flex flex-col items-center">
            <Swords className="text-brand-gold mb-1" size={28} />
            <span className="font-teko font-bold text-[32px]" style={{ color: 'var(--brand-gold)' }}>
              VS
            </span>
          </div>

          <TeamSelector label="客队" selected={teamB} onSelect={setTeamB} />
        </div>

        {/* Simulate Button */}
        <div className="text-center mb-10">
          <button
            onClick={handleSimulate}
            className="btn-primary inline-flex items-center gap-2"
          >
            <Swords size={18} />
            模拟比赛
          </button>
        </div>

        {/* Match Analysis Panel */}
        <AnimatePresence mode="wait">
          {showResult && (
            <motion.div
              key={`${teamA}-${teamB}`}
              className="glass-card p-6 md:p-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            >
              {/* Prediction Header */}
              <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-3 md:gap-4 mb-4 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="text-[32px] md:text-[48px]">{TEAM_FLAGS[teamA] || '🏳'}</span>
                    <span className="font-teko font-bold text-[24px] md:text-[32px] text-white">{teamA}</span>
                  </div>
                  <span className="font-teko font-semibold text-[20px] md:text-[24px] text-text-muted">VS</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[32px] md:text-[48px]">{TEAM_FLAGS[teamB] || '🏳'}</span>
                    <span className="font-teko font-bold text-[24px] md:text-[32px] text-white">{teamB}</span>
                  </div>
                </div>

                <motion.div
                  className="font-teko font-bold text-[56px] md:text-[64px] leading-none"
                  style={{ color: 'var(--brand-gold)' }}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                >
                  {analysis.predictedScoreA} - {analysis.predictedScoreB}
                </motion.div>
                <p className="font-inter text-[14px] text-text-muted mt-2">
                  预测信心度: {analysis.confidence}%
                </p>
              </div>

              {/* Win Probability Bars */}
              <div className="mb-8 space-y-3">
                {/* Team A Win */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-inter text-[13px] text-white flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ background: getTeamGroupColor(teamA) }} />
                      {teamA} 获胜
                    </span>
                    <span className="font-teko font-semibold text-[14px]" style={{ color: getTeamGroupColor(teamA) }}>
                      {analysis.winProbA}%
                    </span>
                  </div>
                  <div className="h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: getTeamGroupColor(teamA) }}
                      initial={{ width: 0 }}
                      animate={{ width: `${analysis.winProbA}%` }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                    />
                  </div>
                </div>
                {/* Draw */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-inter text-[13px] text-white flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ background: 'var(--text-muted)' }} />
                      平局
                    </span>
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
                    <span className="font-inter text-[13px] text-white flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ background: getTeamGroupColor(teamB) }} />
                      {teamB} 获胜
                    </span>
                    <span className="font-teko font-semibold text-[14px]" style={{ color: getTeamGroupColor(teamB) }}>
                      {analysis.winProbB}%
                    </span>
                  </div>
                  <div className="h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: getTeamGroupColor(teamB) }}
                      initial={{ width: 0 }}
                      animate={{ width: `${analysis.winProbB}%` }}
                      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                    />
                  </div>
                </div>
              </div>

              {/* Key Factors */}
              <div className="mb-8">
                <h4 className="font-inter font-semibold text-[13px] uppercase text-text-muted tracking-wider mb-3">
                  关键因素
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {analysis.factors.map((factor, i) => (
                    <motion.div
                      key={i}
                      className="rounded-lg p-3"
                      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)' }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ background: i % 2 === 0 ? getTeamGroupColor(teamA) : getTeamGroupColor(teamB) }}
                        />
                        <span className="font-inter font-medium text-[12px] text-text-muted uppercase tracking-wider">
                          {factor.label}
                        </span>
                      </div>
                      <p className="font-inter text-[13px] text-text-secondary">{factor.value}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Predicted Goal Stats */}
              <div className="grid grid-cols-3 gap-4">
                <motion.div
                  className="text-center rounded-lg p-4"
                  style={{ background: 'rgba(255,255,255,0.05)' }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <span className="font-teko font-bold text-[28px] md:text-[36px] text-white">{analysis.totalGoals}</span>
                  <p className="font-inter text-[12px] text-text-muted mt-1">总进球预测</p>
                </motion.div>
                <motion.div
                  className="text-center rounded-lg p-4"
                  style={{ background: 'rgba(255,255,255,0.05)' }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <span className="font-teko font-bold text-[28px] md:text-[36px] text-white">{analysis.bothScoreProb}%</span>
                  <p className="font-inter text-[12px] text-text-muted mt-1">双方进球概率</p>
                </motion.div>
                <motion.div
                  className="text-center rounded-lg p-4"
                  style={{ background: 'rgba(255,255,255,0.05)' }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 }}
                >
                  <span className="font-teko font-bold text-[28px] md:text-[36px] text-white">{analysis.corners}</span>
                  <p className="font-inter text-[12px] text-text-muted mt-1">角球数预测</p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
