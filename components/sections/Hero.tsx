'use client';

import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';

const titles = [
  'Frontend Engineer',
  'Fullstack Developer',
  'UI/UX Enthusiast',
  'Open Source Lover',
];

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export function Hero() {
  const [typedTitle, setTypedTitle] = useState('');
  const [titleIdx, setTitleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIdx];

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (charIdx < currentTitle.length) {
          setTypedTitle(currentTitle.slice(0, charIdx + 1));
          setCharIdx((c) => c + 1);
        } else {
          setTimeout(() => setDeleting(true), 1400);
        }
      } else {
        if (charIdx > 0) {
          setTypedTitle(currentTitle.slice(0, charIdx - 1));
          setCharIdx((c) => c - 1);
        } else {
          setDeleting(false);
          setTitleIdx((i) => (i + 1) % titles.length);
        }
      }
    }, deleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, titleIdx]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center section-padding overflow-hidden"
    >
      {/* Dot pattern background */}
      <div className="absolute inset-0 dot-pattern text-black/[0.05] dark:text-white/[0.04] pointer-events-none" />

      {/* Yellow accent block top-right */}
      <div className="absolute top-20 right-0 w-48 h-48 md:w-72 md:h-72 bg-accent-yellow border-l-4 border-b-4 border-black dark:border-white opacity-60" />

      <div className="relative max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left column */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-6"
          >
            <motion.div variants={item}>
              <span className="inline-block border-3 border-black dark:border-white bg-accent-yellow text-black px-4 py-1.5 text-sm font-black tracking-widest uppercase shadow-brutal">
                Tersedia untuk Hire 🚀
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="font-black text-6xl md:text-7xl lg:text-8xl leading-none tracking-tight"
            >
              Hai, Saya{' '}
              <span className="relative inline-block">
                Rifani
                <span className="absolute bottom-0 left-0 right-0 h-3 bg-accent-yellow -z-10" />
              </span>
            </motion.h1>

            <motion.div variants={item} className="flex items-center gap-2 min-h-[2rem]">
              <span className="font-bold text-xl md:text-2xl text-black/70 dark:text-white/70">
                {typedTitle}
                <span className="inline-block w-0.5 h-6 bg-black dark:bg-white ml-0.5 animate-pulse" />
              </span>
            </motion.div>

            <motion.p
              variants={item}
              className="text-lg font-medium text-black/60 dark:text-white/60 max-w-md leading-relaxed"
            >
              Saya membangun produk digital yang fungsional, cepat, dan indah secara visual.
              Passionate dalam membuat pengalaman web yang berkesan.
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap gap-4">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black border-3 border-black dark:border-white px-6 py-3 font-black text-base shadow-brutal-yellow hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0px_#FFE500] transition-all duration-150"
              >
                Lihat Project
                <ArrowRight size={18} strokeWidth={3} />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 bg-accent-yellow text-black border-3 border-black px-6 py-3 font-black text-base shadow-brutal hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal-lg transition-all duration-150"
              >
                Hubungi Saya
                <Mail size={18} strokeWidth={3} />
              </Link>
            </motion.div>

            <motion.div variants={item} className="flex items-center gap-6 pt-2">
              {[
                { num: '3+', label: 'Tahun Exp' },
                { num: '20+', label: 'Project' },
                { num: '15+', label: 'Klien' },
              ].map(({ num, label }) => (
                <div key={label} className="text-center">
                  <div className="font-black text-3xl">{num}</div>
                  <div className="text-xs font-bold text-black/50 dark:text-white/50 uppercase tracking-widest">
                    {label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right column — Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.4, duration: 0.6, ease: 'easeOut' }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative">
              {/* Offset block behind */}
              <div className="absolute -bottom-3 -right-3 w-full h-full bg-accent-yellow border-3 border-black dark:border-black" />
              <div className="relative border-4 border-black dark:border-white shadow-brutal dark:shadow-brutal-white bg-white overflow-hidden w-72 h-72 md:w-96 md:h-96">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://api.dicebear.com/7.x/personas/svg?seed=portfolio&backgroundColor=b6e3f4"
                  alt="Rifani — Developer Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Badge floating */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                className="absolute -top-4 -left-8 bg-accent-red text-white border-3 border-black px-3 py-1.5 font-black text-sm shadow-brutal rotate-[-6deg]"
              >
                Open to Work!
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-8 -left-4 bg-accent-blue text-white border-3 border-black px-3 py-1.5 font-black text-sm shadow-brutal rotate-[4deg]"
              >
                Next.js Expert ✦
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <span className="text-xs font-bold tracking-widest uppercase text-black/40 dark:text-white/40">
          Scroll
        </span>
        <div className="w-px h-8 bg-black/30 dark:bg-white/30" />
      </motion.div>
    </section>
  );
}
