import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown, Download, ArrowUpRight, Mail, Sparkles } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.rotatingRoles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.15,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-24 pb-16 px-5 sm:px-8 overflow-hidden"
    >
      {/* Ambient radial glows */}
      <div className="pointer-events-none absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-blue-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-violet-600/15 blur-[120px]" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Content */}
        <div className="lg:col-span-7 space-y-6">
          {/* Availability Indicator */}
          <div className="hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-card text-xs font-medium text-cyan-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            {PERSONAL_INFO.availability}
          </div>

          {/* Animated Intro */}
          <p className="hero-stagger font-mono text-sm sm:text-base text-slate-400">
            Hello, I&apos;m <span className="text-white font-medium">Muhammed Alim MP</span>.
          </p>

          {/* Main Heading */}
          <h1 className="hero-stagger font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-white">
            MUHAMMED <br />
            <span className="text-gradient">ALIM MP</span>
          </h1>

          {/* Rotating Roles */}
          <div className="hero-stagger h-9 sm:h-10 flex items-center overflow-hidden">
            <Sparkles className="w-4 h-4 text-cyan-400 mr-2.5 shrink-0" />
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="font-display text-lg sm:text-2xl font-semibold text-slate-200"
              >
                {PERSONAL_INFO.rotatingRoles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Description */}
          <p className="hero-stagger text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl">
            {PERSONAL_INFO.heroDescription}
          </p>

          {/* CTA Buttons */}
          <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
            <MagneticButton
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 text-white font-semibold text-sm shadow-[0_0_25px_-5px_rgba(59,130,246,0.5)] hover:shadow-[0_0_35px_-5px_rgba(6,182,212,0.7)] transition-all cursor-pointer"
            >
              <span>Explore Projects</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href={PERSONAL_INFO.resumeUrl}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full glass-card text-slate-200 hover:text-white hover:border-cyan-400/50 font-semibold text-sm transition-all cursor-pointer"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              <span>Download Resume</span>
            </MagneticButton>
          </div>

          {/* Social Links */}
          <div className="hero-stagger flex items-center gap-4 pt-4">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
              Connect
            </span>
            <div className="h-[1px] w-8 bg-white/15" />
            <div className="flex items-center gap-3">
              {[
                { icon: FaGithub, href: PERSONAL_INFO.github, label: 'GitHub' },
                { icon: FaLinkedin, href: PERSONAL_INFO.linkedin, label: 'LinkedIn' },
                { icon: FaInstagram, href: PERSONAL_INFO.instagram, label: 'Instagram' },
                { icon: Mail, href: `mailto:${PERSONAL_INFO.email}`, label: 'Email' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.label === 'Email' ? undefined : '_blank'}
                  rel={social.label === 'Email' ? undefined : 'noopener noreferrer'}
                  aria-label={social.label}
                  className="p-2.5 rounded-full glass-card text-slate-300 hover:text-cyan-400 hover:border-cyan-400/40 transition-all hover:-translate-y-0.5"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Visual: Profile Image Placeholder & Floating Elements */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="relative w-72 h-80 sm:w-80 sm:h-96"
          >
            {/* Floating geometric accents */}
            <motion.div
              animate={{ y: [-8, 8, -8], rotate: [0, 6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -left-6 w-20 h-20 rounded-2xl border border-cyan-400/30 bg-cyan-500/5 backdrop-blur-md z-0"
            />
            <motion.div
              animate={{ y: [8, -8, 8], rotate: [0, -8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full border border-violet-500/30 bg-violet-500/10 backdrop-blur-md z-0"
            />

            {/* Main Profile Card */}
            <div className="relative z-10 w-full h-full rounded-3xl glass-card p-3 border border-white/15 shadow-2xl overflow-hidden group">
              <div className="w-full h-full rounded-2xl bg-gradient-to-br from-[#0F111A] via-[#131726] to-[#08090D] flex flex-col items-center justify-center text-center p-6 border border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern opacity-40" />
                <div className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-tr from-blue-500/20 via-violet-500/20 to-cyan-500/20 border border-cyan-400/40 flex items-center justify-center mb-4">
                  <span className="font-display text-3xl font-bold text-gradient">MA</span>
                </div>
                <p className="relative z-10 font-display text-base font-semibold text-white">
                  Profile Photo Placeholder
                </p>
                <p className="relative z-10 text-xs text-slate-400 mt-1 max-w-[180px]">
                  Replace with your professional portrait in <code className="text-cyan-400">HeroSection.tsx</code>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4 text-cyan-400" />
        </motion.div>
      </motion.div>
    </section>
  );
};
