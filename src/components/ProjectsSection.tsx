import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, Layers, CheckCircle2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 mb-3">
            Selected Work
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
            Things I&apos;ve <span className="text-gradient">Built</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="interactive-card group glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Thumbnail Placeholder */}
                <div
                  className={`relative h-48 rounded-2xl bg-gradient-to-br ${project.accentColor} border border-white/10 mb-6 flex items-center justify-center overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-grid-pattern opacity-40" />
                  <span className="font-display text-5xl font-bold text-white/15 group-hover:scale-110 transition-transform duration-500">
                    {project.number}
                  </span>
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#08090D]/70 backdrop-blur-md text-[11px] font-mono text-cyan-300 border border-white/10">
                    Project {project.number}
                  </div>
                </div>

                <h3 className="font-display text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/5 text-slate-300 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-semibold text-cyan-400 group-hover:underline">
                  View Project Details →
                </span>
                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} GitHub`}
                    className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                  >
                    <FaGithub className="w-4 h-4" />
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} Live Demo`}
                    className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card bg-[#0F111A] border border-white/15 rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project modal"
                className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                Project {selectedProject.number}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
                {selectedProject.title}
              </h3>
              <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                {selectedProject.fullDescription}
              </p>

              <div className="mt-6">
                <h4 className="font-display text-sm font-semibold text-white flex items-center gap-2 mb-3">
                  <Layers className="w-4 h-4 text-cyan-400" />
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {selectedProject.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 text-cyan-300 border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-white text-sm font-medium transition-colors"
                >
                  <FaGithub className="w-4 h-4" />
                  GitHub Repository
                </a>
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-medium"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
