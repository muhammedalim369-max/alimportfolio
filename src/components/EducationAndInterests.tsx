import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Compass, Cpu, Palette, Users, Code } from 'lucide-react';
import { EDUCATION_TIMELINE, INTERESTS } from '../data/portfolioData';

const INTEREST_ICONS = [Cpu, Code, Compass, BookOpen, Palette, Users];

export const EducationAndInterests: React.FC = () => {
  return (
    <>
      {/* Education Section */}
      <section id="education" className="relative py-24 sm:py-32 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 mb-3">
              Academic Foundation
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
              <span className="text-gradient">Education</span>
            </h2>
          </div>

          {EDUCATION_TIMELINE.map((edu) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-cyan-500/15 text-cyan-400 shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {edu.institution}
                    </h3>
                    <p className="text-sm text-cyan-400 font-medium mt-0.5">{edu.degree}</p>
                    <p className="text-xs text-slate-400 mt-1">{edu.location}</p>
                  </div>
                </div>
                <span className="self-start sm:self-center px-3.5 py-1.5 rounded-full text-xs font-mono bg-white/5 text-slate-300 border border-white/10">
                  {edu.period}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
                <div>
                  <h4 className="font-display text-sm font-semibold text-white mb-3">
                    Relevant Coursework
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1 rounded-lg text-xs bg-white/5 text-slate-300 border border-white/10"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold text-white mb-3">
                    Academic Activities &amp; Interests
                  </h4>
                  <ul className="space-y-2">
                    {edu.activities.map((act) => (
                      <li key={act} className="text-sm text-slate-400 flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Beyond Code / Interests Section */}
      <section id="interests" className="relative py-24 sm:py-32 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 mb-3">
              Beyond Code
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
              My <span className="text-gradient">Interests</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INTERESTS.map((interest, idx) => {
              const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
              return (
                <motion.div
                  key={interest.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="glass-card glass-card-hover p-6 rounded-2xl"
                >
                  <div className="p-2.5 rounded-xl bg-violet-500/10 text-violet-300 border border-violet-500/20 w-fit mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{interest.title}</h3>
                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                    {interest.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
