'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const { resolvedTheme } = useTheme();

  const isDark = resolvedTheme === 'dark';
  const cursorColor = isDark ? '#FFE500' : '#0057FF';
  const borderColor = isDark ? '#000' : '#fff';

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="hidden md:block fixed pointer-events-none z-[99999]"
      animate={{
        x: position.x - (isHovering ? 16 : 6),
        y: position.y - (isHovering ? 16 : 6),
        width: isHovering ? 32 : 12,
        height: isHovering ? 32 : 12,
      }}
      transition={{ type: 'spring', stiffness: 500, damping: 30, mass: 0.5 }}
    >
      <div
        className="w-full h-full rounded-full transition-all duration-150"
        style={{
          backgroundColor: cursorColor,
          opacity: 0.85,
          border: isHovering ? `2px solid ${borderColor}` : 'none',
        }}
      />
    </motion.div>
  );
}
