import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.exp-card', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="relative py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 mb-3">
            Journey &amp; Roles
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
            Experience &amp; <span className="text-gradient">Involvement</span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Editable timeline for internships, student coordination, technical clubs, workshops, and leadership roles.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-10 border-l border-white/10 space-y-8">
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="exp-card relative">
              {/* Timeline dot */}
              <span className="absolute -left-[31px] sm:-left-[47px] top-6 flex h-4 w-4 items-center justify-center rounded-full bg-[#08090D] border-2 border-cyan-400 shadow-[0_0_12px_#06B6D4]" />

              <div className="glass-card glass-card-hover p-6 sm:p-7 rounded-2xl">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-300 border border-blue-500/20">
                    <Briefcase className="w-3.5 h-3.5" />
                    {exp.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    {exp.duration}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white">{exp.role}</h3>
                <p className="text-sm font-medium text-cyan-400 mt-1">{exp.organization}</p>
                <p className="text-sm text-slate-400 leading-relaxed mt-3">{exp.description}</p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/5 text-slate-300 border border-white/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
