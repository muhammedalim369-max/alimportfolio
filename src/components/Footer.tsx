import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#08090D]/90 py-12 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-display text-lg font-bold text-white tracking-tight">
            {PERSONAL_INFO.name}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            &ldquo;Designed with curiosity. Built with passion.&rdquo;
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
          <a href="#experience" className="hover:text-cyan-400 transition-colors">Experience</a>
          <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
        </div>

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
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <social.icon className="w-4 h-4" />
            </a>
          ))}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 p-2.5 rounded-full glass-card text-cyan-400 hover:border-cyan-400/50 transition-all cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
      </div>
    </footer>
  );
};
