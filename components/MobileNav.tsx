'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { House, User, Layers, Briefcase, Mail } from 'lucide-react';
import { useScrollDirection } from '@/hooks/useScrollDirection';
import { motion, AnimatePresence } from 'framer-motion';

const mobileLinks = [
  { href: '/#hero',    label: 'Home',    icon: House,    sectionId: 'hero',       type: 'anchor' },
  { href: '/#about',   label: 'About',   icon: User,     sectionId: 'about',      type: 'anchor' },
  { href: '/#projects',label: 'Projects',icon: Layers,   sectionId: 'projects',   type: 'anchor' },
  { href: '/experience',label: 'Work',   icon: Briefcase,sectionId: 'experience', type: 'route'  },
  { href: '/contact',  label: 'Contact', icon: Mail,     sectionId: 'contact',    type: 'route'  },
];

export function MobileNav() {
  const scrollDir = useScrollDirection(8);
  const [activeSection, setActiveSection] = useState('hero');
  const pathname = usePathname();

  useEffect(() => {
    const ids = ['hero', 'about', 'projects'];
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [pathname]);

  return (
    <motion.div
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex justify-center"
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 16px)', paddingTop: '8px' }}
      animate={{ y: scrollDir === 'down' ? 120 : 0 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
    >
      {/* Floating pill container */}
      <nav className="flex items-center gap-1 bg-white dark:bg-zinc-900 border-2 border-black dark:border-white rounded-2xl px-2 py-2 shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff]">
        {mobileLinks.map(({ href, label, icon: Icon, sectionId, type }) => {
          const isActive =
            type === 'route'
              ? pathname === href || pathname.startsWith(href)
              : activeSection === sectionId;

          return (
            <Link
              key={href}
              href={href}
              className="relative flex flex-col items-center justify-center"
            >
              <motion.div
                whileTap={{ scale: 0.85 }}
                className={`relative flex flex-col items-center justify-center gap-0.5 px-3 py-2 rounded-xl transition-colors duration-200 ${
                  isActive
                    ? 'bg-accent-yellow text-black'
                    : 'text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10'
                }`}
              >
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.5 : 1.8}
                />
                <AnimatePresence>
                  {isActive && (
                    <motion.span
                      key="label"
                      initial={{ opacity: 0, y: -4, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={{ opacity: 0, y: -4, height: 0 }}
                      transition={{ duration: 0.18 }}
                      className="text-[9px] font-black uppercase tracking-wide leading-none overflow-hidden"
                    >
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          );
        })}
      </nav>
    </motion.div>
  );
}
