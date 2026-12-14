import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const MARQUEE_TECHS = [
  'C',
  'Java',
  'Python',
  'JavaScript',
  'TypeScript',
  'React.js',
  'Next.js',
  'Tailwind CSS',
  'Node.js',
  'Express.js',
  'MySQL',
  'PostgreSQL',
  'MongoDB',
  'Git',
  'Figma',
  'GSAP',
  'Framer Motion',
  'Three.js',
];

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 mb-3">
            Tech Stack
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Categorized technologies &amp; tools (editable placeholders — customize to reflect your exact proficiency).
          </p>
        </div>
      </div>

      {/* Moving Technology Marquee */}
      <div className="relative w-full py-4 mb-14 border-y border-white/10 bg-white/[0.02] overflow-hidden">
        <div className="animate-marquee flex items-center gap-6">
          {[...MARQUEE_TECHS, ...MARQUEE_TECHS].map((tech, idx) => (
            <div
              key={`${tech}-${idx}`}
              className="px-5 py-2 rounded-full glass-card text-sm font-mono text-slate-300 whitespace-nowrap border border-white/10"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>

      {/* Categorized Skill Cards */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILL_CATEGORIES.map((cat, idx) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="glass-card glass-card-hover p-6 rounded-2xl"
          >
            <h3 className="font-display text-lg font-bold text-white">{cat.title}</h3>
            <p className="text-xs text-slate-400 mt-1 mb-5">{cat.subtitle}</p>

            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill.name}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 text-slate-200 border border-white/10 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
