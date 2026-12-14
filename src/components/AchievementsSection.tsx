import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, Code2, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

const ICONS = [Award, Trophy, Code2, Sparkles];

export const AchievementsSection: React.FC = () => {
  return (
    <section id="achievements" className="relative py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 mb-3">
            Recognition
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
            Milestones &amp; <span className="text-gradient">Achievements</span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Editable placeholders for academic honors, hackathons, coding competitions, and technical events.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-card glass-card-hover p-6 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-slate-400">{item.date}</span>
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-violet-300">
                    {item.category}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white mt-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-cyan-400/90 mt-1">{item.organization}</p>
                  <p className="text-sm text-slate-400 leading-relaxed mt-3">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
