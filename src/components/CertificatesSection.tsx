import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Eye, X } from 'lucide-react';
import { CERTIFICATES, type CertificateItem } from '../data/portfolioData';

const CATEGORIES = ['All', 'Web Dev', 'Programming', 'Cloud & Tools', 'Workshops'] as const;

export const CertificatesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  const filtered =
    activeCategory === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === activeCategory);

  return (
    <section id="certificates" className="relative py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 mb-3">
              Continuous Learning
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
              Certifications &amp; <span className="text-gradient">Learning</span>
            </h2>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50'
                    : 'glass-card text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((cert) => (
            <motion.div
              key={cert.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="glass-card glass-card-hover p-5 rounded-2xl flex flex-col justify-between"
            >
              <div>
                <div className="h-32 rounded-xl bg-gradient-to-br from-blue-500/10 via-violet-500/10 to-cyan-500/10 border border-white/10 flex flex-col items-center justify-center mb-4">
                  <Award className="w-8 h-8 text-cyan-400/80 mb-1.5" />
                  <span className="text-[11px] font-mono text-slate-400">
                    Certificate Preview
                  </span>
                </div>

                <span className="text-[11px] font-mono text-cyan-400">{cert.category}</span>
                <h3 className="font-display text-base font-bold text-white mt-1">
                  {cert.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {cert.issuer} • {cert.date}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-3">
                  {cert.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/5 text-slate-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPreviewCert(cert)}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 hover:bg-cyan-500/15 border border-white/10 hover:border-cyan-400/40 text-xs font-semibold text-white transition-all cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-cyan-400" />
                View Certificate
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card bg-[#0F111A] border border-white/15 rounded-3xl max-w-lg w-full p-6 sm:p-8 relative"
            >
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="h-52 rounded-2xl bg-gradient-to-br from-blue-500/15 via-violet-500/15 to-cyan-500/15 border border-white/10 flex flex-col items-center justify-center text-center p-6 mb-5">
                <Award className="w-12 h-12 text-cyan-400 mb-3" />
                <p className="font-display text-lg font-bold text-white">{previewCert.title}</p>
                <p className="text-xs text-slate-400 mt-1">
                  Issued by {previewCert.issuer} ({previewCert.date})
                </p>
              </div>

              <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                Skills Covered
              </p>
              <div className="flex flex-wrap gap-2">
                {previewCert.skills.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 text-cyan-300 border border-white/10"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
