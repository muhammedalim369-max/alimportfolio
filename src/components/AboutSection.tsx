import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Quote, Sparkles } from 'lucide-react';
import { ABOUT_SUBSECTIONS, PERSONAL_INFO } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Side: Profile Image & Floating Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl glass-card p-3 border border-white/10 overflow-hidden">
              <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-[#0F111A] to-[#141829] flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern opacity-30" />
                <div className="relative z-10 w-28 h-28 rounded-full bg-gradient-to-tr from-blue-500/20 to-cyan-400/20 border border-white/15 flex items-center justify-center mb-4">
                  <span className="font-display text-4xl font-bold text-gradient">MA</span>
                </div>
                <p className="relative z-10 font-display text-lg font-semibold text-white">
                  Muhammed Alim MP
                </p>
                <p className="relative z-10 text-xs text-slate-400 mt-1">
                  CSE Student • AJCE Kanjirappally
                </p>
              </div>
            </div>

            {/* Floating Info Card */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-6 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 glass-card p-4 rounded-2xl border border-cyan-400/30 shadow-xl max-w-xs"
            >
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/15 text-cyan-400 shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    Amal Jyothi College of Engineering
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Kanjirappally, Kerala
                  </p>
                  <p className="text-xs text-cyan-400 mt-1 font-medium">
                    Computer Science &amp; Engineering
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side: Story & Subsections */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-cyan-400 mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>About Me</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
                A Little <span className="text-gradient">About Me</span>
              </h2>
              <p className="mt-5 text-slate-300 text-base sm:text-lg leading-relaxed">
                {PERSONAL_INFO.aboutDescription}
              </p>
            </div>

            {/* Subsections Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ABOUT_SUBSECTIONS.map((sub, idx) => (
                <div
                  key={sub.id}
                  className={`glass-card glass-card-hover p-5 rounded-2xl ${
                    idx === ABOUT_SUBSECTIONS.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <h3 className="font-display text-base font-semibold text-white mb-2">
                    {sub.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{sub.content}</p>
                </div>
              ))}
            </div>

            {/* Personal Philosophy */}
            <div className="glass-card p-6 rounded-2xl border-l-4 border-l-cyan-400 flex items-center gap-4">
              <Quote className="w-8 h-8 text-cyan-400/60 shrink-0" />
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1">
                  Personal Philosophy
                </p>
                <p className="font-display text-lg sm:text-xl font-semibold text-white">
                  &ldquo;{PERSONAL_INFO.philosophy}&rdquo;
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
