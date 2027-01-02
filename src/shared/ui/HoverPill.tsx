'use client';

import { AnimatePresence, motion } from 'framer-motion';
import type { PillRect } from '../hooks';
import { cn } from '../lib';

interface HoverPillProps {
  pill: PillRect | null;
  className?: string;
}

export const HoverPill = ({ pill, className }: HoverPillProps) => (
  <AnimatePresence>
    {pill && (
      <motion.div
        className={cn('absolute bg-surface-hover rounded-full', className)}
        initial={{ opacity: 0, ...pill }}
        animate={{ opacity: 1, ...pill }}
        exit={{ opacity: 0 }}
        transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
      />
    )}
  </AnimatePresence>
);
