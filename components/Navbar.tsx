'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { useScrollDirection } from '@/hooks/useScrollDirection';
import { motion } from 'framer-motion';

const navLinks = [
  { href: '/#hero', label: 'Home', type: 'anchor' },
  { href: '/#about', label: 'About', type: 'anchor' },
  { href: '/#projects', label: 'Projects', type: 'anchor' },
  { href: '/experience', label: 'Experience', type: 'route' },
  { href: '/contact', label: 'Contact', type: 'route' },
];

export function Navbar() {
  const scrollDir = useScrollDirection(10);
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
    <motion.header
      className="fixed top-1 left-0 right-0 z-50 px-4"
      animate={{ y: scrollDir === 'down' ? -120 : 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <nav className="max-w-6xl mx-auto bg-cream dark:bg-ink border-3 border-black dark:border-white shadow-brutal dark:shadow-brutal-white flex items-center justify-between px-5 py-3">
        {/* Logo */}
        <Link href="/" className="font-black text-2xl tracking-tight hover:text-accent-yellow transition-colors duration-150">
          &lt;Rifani /&gt;
        </Link>

        {/* Nav Links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map(({ href, label, type }) => {
            const isActive =
              type === 'route'
                ? pathname === href || pathname.startsWith(href)
                : activeSection === href.replace('/#', '');
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`px-3 py-1.5 font-bold text-sm transition-all duration-150 border-2 border-transparent hover:border-black dark:hover:border-white hover:bg-accent-yellow hover:text-black ${
                    isActive
                      ? 'bg-accent-yellow text-black border-2 border-black dark:border-black'
                      : ''
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right: Theme toggle */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
        </div>
      </nav>
    </motion.header>
  );
}
