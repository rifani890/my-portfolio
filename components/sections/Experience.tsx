'use client';

import { motion } from 'framer-motion';
import { experiences } from '@/lib/data';
import { CheckCircle2 } from 'lucide-react';

export function Experience() {
  return (
    <section id="experience" className="section-padding bg-black dark:bg-white text-white dark:text-black">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <span className="text-sm font-black tracking-widest uppercase text-white/40 dark:text-black/40">
            04 — Experience
          </span>
          <h2 className="font-black text-5xl md:text-6xl mt-2 text-white dark:text-black">
            Perjalanan{' '}
            <span className="relative inline-block">
              Karir
              <span className="absolute bottom-0 left-0 right-0 h-3 bg-accent-yellow -z-10" />
            </span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line (desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/20 dark:bg-black/20 -translate-x-1/2" />
          {/* Left line (mobile) */}
          <div className="md:hidden absolute left-6 top-0 bottom-0 w-0.5 bg-white/20 dark:bg-black/20" />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div key={exp.id} className="relative">
                  {/* Center dot (desktop) */}
                  <div
                    className="hidden md:flex absolute left-1/2 top-6 -translate-x-1/2 w-5 h-5 border-3 border-white dark:border-black z-10 items-center justify-center"
                    style={{ backgroundColor: exp.color }}
                  />
                  {/* Left dot (mobile) */}
                  <div
                    className="md:hidden absolute left-6 top-6 -translate-x-1/2 w-4 h-4 border-2 border-white dark:border-black z-10"
                    style={{ backgroundColor: exp.color }}
                  />

                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className={`md:w-[46%] ml-12 md:ml-0 ${isLeft ? 'md:mr-auto' : 'md:ml-auto'}`}
                  >
                    <div
                      className="border-3 border-white dark:border-black bg-white/5 dark:bg-black/5 p-6 hover:-translate-x-1 hover:-translate-y-1 transition-all duration-150"
                      style={{
                        boxShadow: `4px 4px 0px ${exp.color}`,
                      }}
                    >
                      <div className="flex items-start gap-4 mb-4">
                        {/* Company icon */}
                        <div
                          className="w-12 h-12 border-3 border-white dark:border-black flex items-center justify-center font-black text-sm flex-shrink-0"
                          style={{ backgroundColor: exp.color, color: '#0a0a0a' }}
                        >
                          {exp.initials}
                        </div>
                        <div>
                          <h3 className="font-black text-lg leading-tight">{exp.role}</h3>
                          <p className="font-bold text-white/70 dark:text-black/70 text-sm">
                            {exp.company}
                          </p>
                          <span
                            className="inline-block mt-1 border-2 border-white/40 dark:border-black/40 px-2 py-0.5 text-xs font-bold text-white/60 dark:text-black/60"
                          >
                            {exp.period}
                          </span>
                        </div>
                      </div>

                      <ul className="flex flex-col gap-2">
                        {exp.description.map((desc, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm font-medium text-white/80 dark:text-black/80">
                            <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0 text-accent-yellow" strokeWidth={2.5} />
                            {desc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
