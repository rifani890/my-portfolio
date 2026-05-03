'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, GitFork } from 'lucide-react';
import { projects } from '@/lib/data';

type Category = 'all' | 'web' | 'mobile' | 'design';

const categories: { value: Category; label: string }[] = [
  { value: 'all', label: 'Semua' },
  { value: 'web', label: 'Web' },
  { value: 'mobile', label: 'Mobile' },
  { value: 'design', label: 'Design' },
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const filtered = projects.filter(
    (p) => activeCategory === 'all' || p.category === activeCategory
  );

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-12">
          <span className="text-sm font-black tracking-widest uppercase text-black/40 dark:text-white/40">
            03 — Projects
          </span>
          <h2 className="font-black text-5xl md:text-6xl mt-2">
            Karya{' '}
            <span className="relative inline-block">
              Terbaik
              <span className="absolute bottom-0 left-0 right-0 h-3 bg-accent-yellow -z-10" />
            </span>
          </h2>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setActiveCategory(value)}
              className={`px-4 py-2 font-black text-sm border-3 border-black dark:border-white transition-all duration-150 ${
                activeCategory === value
                  ? 'bg-black dark:bg-white text-white dark:text-black shadow-brutal-yellow'
                  : 'bg-cream dark:bg-ink hover:bg-accent-yellow hover:text-black hover:border-black shadow-brutal dark:shadow-brutal-white hover:-translate-x-0.5 hover:-translate-y-0.5'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="group border-3 border-black dark:border-white shadow-brutal dark:shadow-brutal-white hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal-lg dark:hover:shadow-brutal-lg-white transition-all duration-150 bg-cream dark:bg-ink"
              >
                {/* Cover image */}
                <div className="relative h-48 border-b-3 border-black dark:border-white overflow-hidden">
                  <Image
                    src={project.coverUrl}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {project.featured && (
                    <div className="absolute top-3 left-3 bg-accent-yellow text-black border-2 border-black px-2 py-0.5 text-xs font-black uppercase">
                      Featured
                    </div>
                  )}
                  <div className="absolute top-3 right-3 bg-black dark:bg-white text-white dark:text-black border-2 border-black dark:border-white px-2 py-0.5 text-xs font-black uppercase capitalize">
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col gap-3">
                  <h3 className="font-black text-xl">{project.title}</h3>
                  <p className="text-sm font-medium text-black/60 dark:text-white/60 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="border-2 border-black dark:border-white px-2 py-0.5 text-xs font-bold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 mt-1">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-accent-yellow text-black border-2 border-black py-2 font-black text-sm shadow-[2px_2px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#000] transition-all duration-100"
                    >
                      <ExternalLink size={14} strokeWidth={3} />
                      Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-cream dark:bg-ink border-2 border-black dark:border-white py-2 font-black text-sm shadow-brutal dark:shadow-brutal-white hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg dark:hover:shadow-brutal-lg-white transition-all duration-100"
                    >
                      <GitFork size={14} strokeWidth={2} />
                      GitHub
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20 border-3 border-black dark:border-white shadow-brutal dark:shadow-brutal-white">
            <p className="font-black text-2xl">Belum ada project di kategori ini.</p>
          </div>
        )}
      </div>
    </section>
  );
}
