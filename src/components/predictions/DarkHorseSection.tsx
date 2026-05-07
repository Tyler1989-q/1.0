import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Sparkles, Shield, Crown, Zap, Star } from 'lucide-react';
import { DARK_HORSE_TEAMS, TEAM_FLAGS, TEAM_GROUPS, GROUP_COLORS } from './data';


function getTeamGroupColor(teamName: string): string {
  const group = TEAM_GROUPS[teamName];
  return group ? GROUP_COLORS[group] : 'rgba(255,255,255,0.3)';
}

const horseIcons = [Shield, Crown, Zap, Star];

export default function DarkHorseSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    gsap.from('.darkhorse-card', {
      y: 40,
      opacity: 0,
      scale: 0.97,
      duration: 0.6,
      stagger: 0.1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.darkhorse-grid',
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="w-full py-20" style={{ background: 'var(--brand-blue)' }}>
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="text-brand-gold" size={28} />
            <h2
              className="font-teko font-semibold uppercase leading-tight tracking-[-1.5px]"
              style={{ fontSize: 'clamp(36px, 5vw, 52px)', color: 'var(--brand-gold)' }}
            >
              黑马球队
            </h2>
            <Sparkles className="text-brand-gold" size={28} />
          </div>
          <p className="font-inter text-[14px] text-text-muted mt-2">
            这四支球队可能在2026世界杯上创造惊喜
          </p>
        </div>

        {/* Dark Horse Cards */}
        <div className="darkhorse-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DARK_HORSE_TEAMS.map((team, i) => {
            const IconComp = horseIcons[i % horseIcons.length];
            const groupColor = getTeamGroupColor(team.name);

            return (
              <div
                key={team.name}
                className="darkhorse-card glass-card p-6 text-center group"
                style={{ borderTop: `3px solid ${groupColor}` }}
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${groupColor}20` }}
                >
                  <IconComp size={24} style={{ color: groupColor }} />
                </div>

                {/* Flag */}
                <span className="text-[48px] block mb-2">{TEAM_FLAGS[team.name] || '🏳'}</span>

                {/* Team Name */}
                <h3 className="font-teko font-bold text-[24px] text-white mb-1">
                  {team.name}
                </h3>

                {/* Probability Badge */}
                <div
                  className="inline-block font-teko font-semibold text-[14px] px-3 py-1 rounded-full mb-4"
                  style={{ background: `${groupColor}20`, color: groupColor }}
                >
                  晋级概率 {team.probability}
                </div>

                {/* Description */}
                <p className="font-inter text-[13px] text-text-secondary leading-relaxed">
                  {team.description}
                </p>

                {/* Key Player */}
                <div className="mt-4 pt-4 border-t border-border-dark">
                  <span className="font-inter text-[12px] text-text-muted uppercase tracking-wider">关键球员</span>
                  <p className="font-inter font-medium text-[14px] text-white mt-1">{team.keyPlayer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
