import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  BRACKET_LEFT_RO16,
  BRACKET_LEFT_QF,
  BRACKET_LEFT_SF,
  BRACKET_LEFT_FINALIST,
  BRACKET_RIGHT_RO16,
  BRACKET_RIGHT_QF,
  BRACKET_RIGHT_SF,
  BRACKET_RIGHT_FINALIST,
  BRACKET_FINAL,
  TEAM_FLAGS,
  GROUP_COLORS,
  TEAM_GROUPS,
} from './data';
import type { BracketMatch } from './data';
import MatchDetailModal from './MatchDetailModal';


interface MatchNodeProps {
  match: BracketMatch;
  onClick: (match: BracketMatch) => void;
  isFinal?: boolean;
}

function getTeamGroupColor(teamName: string): string {
  const group = TEAM_GROUPS[teamName];
  return group ? GROUP_COLORS[group] : 'rgba(255,255,255,0.3)';
}

function MatchNode({ match, onClick, isFinal }: MatchNodeProps) {
  const winnerA = match.teamA.probability > match.teamB.probability;

  return (
    <div
      className={`bracket-node cursor-pointer transition-all duration-300 hover:-translate-y-0.5 ${isFinal ? 'w-[180px] md:w-[200px]' : 'w-[130px] md:w-[160px]'}`}
      style={{
        border: '1px solid var(--glass-border)',
        borderRadius: '8px',
        background: 'var(--glass-base)',
        backdropFilter: 'blur(10px)',
        overflow: 'hidden',
      }}
      onClick={() => onClick(match)}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--brand-gold)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 0 16px rgba(245,184,46,0.2)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--glass-border)';
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
      }}
    >
      {/* Team A */}
      <div
        className="flex items-center gap-1.5 px-2 md:px-3 py-1.5 border-b border-border-dark"
        style={{
          borderLeft: winnerA ? `3px solid var(--brand-gold)` : '3px solid transparent',
        }}
      >
        <span className="text-[14px] md:text-[16px] shrink-0">{TEAM_FLAGS[match.teamA.name] || '🏳'}</span>
        <span className="font-inter font-medium text-[11px] md:text-[12px] text-white truncate flex-1">
          {match.teamA.name}
        </span>
        <span
          className="font-teko font-semibold text-[11px] md:text-[12px] shrink-0"
          style={{ color: getTeamGroupColor(match.teamA.name) }}
        >
          {match.teamA.probability}%
        </span>
      </div>
      {/* Team B */}
      <div
        className="flex items-center gap-1.5 px-2 md:px-3 py-1.5"
        style={{
          borderLeft: !winnerA ? `3px solid var(--brand-gold)` : '3px solid transparent',
        }}
      >
        <span className="text-[14px] md:text-[16px] shrink-0">{TEAM_FLAGS[match.teamB.name] || '🏳'}</span>
        <span className="font-inter font-medium text-[11px] md:text-[12px] text-white truncate flex-1">
          {match.teamB.name}
        </span>
        <span
          className="font-teko font-semibold text-[11px] md:text-[12px] shrink-0"
          style={{ color: getTeamGroupColor(match.teamB.name) }}
        >
          {match.teamB.probability}%
        </span>
      </div>
    </div>
  );
}

interface BracketColumnProps {
  matches: BracketMatch[];
  roundLabel: string;
  onMatchClick: (match: BracketMatch) => void;
}

function BracketColumn({ matches, roundLabel, onMatchClick }: BracketColumnProps) {
  return (
    <div className="flex flex-col items-center gap-3 md:gap-4">
      <span className="font-inter text-[10px] md:text-[11px] uppercase text-text-muted tracking-wider mb-1">
        {roundLabel}
      </span>
      <div className="flex flex-col gap-2 md:gap-3">
        {matches.map((match) => (
          <MatchNode key={match.id} match={match} onClick={onMatchClick} />
        ))}
      </div>
    </div>
  );
}

export default function BracketVisualizer() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedMatch, setSelectedMatch] = useState<BracketMatch | null>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    // Bracket nodes cascade reveal from outer rounds inward
    const ro16Nodes = gsap.utils.toArray('.bracket-ro16') as HTMLElement[];
    const qfNodes = gsap.utils.toArray('.bracket-qf') as HTMLElement[];
    const sfNodes = gsap.utils.toArray('.bracket-sf') as HTMLElement[];
    const finalistNodes = gsap.utils.toArray('.bracket-finalist') as HTMLElement[];
    const finalNodes = gsap.utils.toArray('.bracket-final') as HTMLElement[];

    [ro16Nodes, qfNodes, sfNodes, finalistNodes, finalNodes].forEach((nodes, roundIdx) => {
      gsap.from(nodes, {
        opacity: 0,
        scale: 0.9,
        duration: 0.4,
        stagger: 0.04,
        ease: 'expo.out',
        delay: roundIdx * 0.3,
        scrollTrigger: {
          trigger: '.bracket-container',
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    });
  }, { scope: sectionRef });

  const handleMatchClick = (match: BracketMatch) => {
    setSelectedMatch(match);
  };

  return (
    <section ref={sectionRef} className="w-full py-20" style={{ background: 'var(--dark-surface)' }}>
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-teko font-semibold uppercase text-white leading-tight tracking-[-1.5px]"
            style={{ fontSize: 'clamp(36px, 5vw, 52px)' }}
          >
            淘汰赛对阵图
          </h2>
          <p className="font-inter text-[14px] text-text-muted mt-2">
            点击任意比赛查看详细预测分析
          </p>
        </div>

        {/* Bracket Container */}
        <div className="bracket-container overflow-x-auto no-scrollbar pb-4">
          {/* Desktop: Full bracket side by side */}
          <div className="hidden lg:flex items-center justify-center gap-6 xl:gap-8 min-w-[1200px]">
            {/* Left Half */}
            <div className="flex items-center gap-4 xl:gap-6">
              <div className="bracket-ro16">
                <BracketColumn matches={BRACKET_LEFT_RO16} roundLabel="1/16决赛" onMatchClick={handleMatchClick} />
              </div>
              <div className="bracket-qf">
                <BracketColumn matches={BRACKET_LEFT_QF} roundLabel="1/8决赛" onMatchClick={handleMatchClick} />
              </div>
              <div className="bracket-sf">
                <BracketColumn matches={BRACKET_LEFT_SF} roundLabel="1/4决赛" onMatchClick={handleMatchClick} />
              </div>
              <div className="bracket-finalist">
                <BracketColumn matches={BRACKET_LEFT_FINALIST} roundLabel="半决赛" onMatchClick={handleMatchClick} />
              </div>
            </div>

            {/* Final */}
            <div className="bracket-final flex flex-col items-center gap-2 mx-4">
              <span className="font-inter text-[11px] uppercase text-brand-gold tracking-wider mb-1 font-semibold">
                决赛
              </span>
              {BRACKET_FINAL.map((match) => (
                <MatchNode key={match.id} match={match} onClick={handleMatchClick} isFinal />
              ))}
            </div>

            {/* Right Half */}
            <div className="flex items-center gap-4 xl:gap-6">
              <div className="bracket-finalist">
                <BracketColumn matches={BRACKET_RIGHT_FINALIST} roundLabel="半决赛" onMatchClick={handleMatchClick} />
              </div>
              <div className="bracket-sf">
                <BracketColumn matches={BRACKET_RIGHT_SF} roundLabel="1/4决赛" onMatchClick={handleMatchClick} />
              </div>
              <div className="bracket-qf">
                <BracketColumn matches={BRACKET_RIGHT_QF} roundLabel="1/8决赛" onMatchClick={handleMatchClick} />
              </div>
              <div className="bracket-ro16">
                <BracketColumn matches={BRACKET_RIGHT_RO16} roundLabel="1/16决赛" onMatchClick={handleMatchClick} />
              </div>
            </div>
          </div>

          {/* Tablet: Horizontal scroll */}
          <div className="hidden md:flex lg:hidden items-start gap-6 min-w-[1000px] px-4">
            {/* Left */}
            <div className="flex gap-4 bracket-ro16 bracket-qf bracket-sf bracket-finalist">
              <BracketColumn matches={BRACKET_LEFT_RO16} roundLabel="1/16决赛(左)" onMatchClick={handleMatchClick} />
              <BracketColumn matches={BRACKET_LEFT_QF} roundLabel="1/8决赛(左)" onMatchClick={handleMatchClick} />
              <BracketColumn matches={BRACKET_LEFT_SF} roundLabel="1/4决赛(左)" onMatchClick={handleMatchClick} />
              <BracketColumn matches={BRACKET_LEFT_FINALIST} roundLabel="半决赛(左)" onMatchClick={handleMatchClick} />
            </div>
            {/* Final */}
            <div className="bracket-final">
              <BracketColumn matches={BRACKET_FINAL} roundLabel="决赛" onMatchClick={handleMatchClick} />
            </div>
            {/* Right */}
            <div className="flex gap-4 bracket-ro16 bracket-qf bracket-sf bracket-finalist">
              <BracketColumn matches={BRACKET_RIGHT_FINALIST} roundLabel="半决赛(右)" onMatchClick={handleMatchClick} />
              <BracketColumn matches={BRACKET_RIGHT_SF} roundLabel="1/4决赛(右)" onMatchClick={handleMatchClick} />
              <BracketColumn matches={BRACKET_RIGHT_QF} roundLabel="1/8决赛(右)" onMatchClick={handleMatchClick} />
              <BracketColumn matches={BRACKET_RIGHT_RO16} roundLabel="1/16决赛(右)" onMatchClick={handleMatchClick} />
            </div>
          </div>

          {/* Mobile: Stacked rounds */}
          <div className="flex md:hidden flex-col gap-8">
            {/* Left Rounds */}
            <div>
              <h4 className="font-teko font-semibold text-[18px] text-text-muted uppercase mb-4 text-center">左半区</h4>
              <div className="flex flex-col gap-6 bracket-ro16 bracket-qf bracket-sf bracket-finalist">
                <BracketColumn matches={BRACKET_LEFT_RO16.slice(0, 4)} roundLabel="1/16决赛" onMatchClick={handleMatchClick} />
                <BracketColumn matches={BRACKET_LEFT_QF.slice(0, 2)} roundLabel="1/8决赛" onMatchClick={handleMatchClick} />
                <BracketColumn matches={BRACKET_LEFT_SF.slice(0, 1)} roundLabel="1/4决赛" onMatchClick={handleMatchClick} />
              </div>
            </div>

            {/* Final */}
            <div className="bracket-final">
              <BracketColumn matches={BRACKET_FINAL} roundLabel="决赛" onMatchClick={handleMatchClick} />
            </div>

            {/* Right Rounds */}
            <div>
              <h4 className="font-teko font-semibold text-[18px] text-text-muted uppercase mb-4 text-center">右半区</h4>
              <div className="flex flex-col gap-6 bracket-ro16 bracket-qf bracket-sf bracket-finalist">
                <BracketColumn matches={BRACKET_RIGHT_RO16.slice(0, 4)} roundLabel="1/16决赛" onMatchClick={handleMatchClick} />
                <BracketColumn matches={BRACKET_RIGHT_QF.slice(0, 2)} roundLabel="1/8决赛" onMatchClick={handleMatchClick} />
                <BracketColumn matches={BRACKET_RIGHT_SF.slice(0, 1)} roundLabel="1/4决赛" onMatchClick={handleMatchClick} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Match Detail Modal */}
      {selectedMatch && (
        <MatchDetailModal
          match={selectedMatch}
          onClose={() => setSelectedMatch(null)}
        />
      )}
    </section>
  );
}
