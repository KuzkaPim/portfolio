'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { BackButton, Container, Switches } from '@/src/shared/ui';
import { NAV_ITEMS } from '../constants';

interface DesktopHeaderProps {
  isHomePage: boolean;
  onBack: () => void;
}

export const DesktopHeader = ({ isHomePage, onBack }: DesktopHeaderProps) => {
  const t = useTranslations('nav');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <header className="text-navigation text-md hidden lg:block sticky my-2 top-2 z-20">
      <Container>
        <div className="flex justify-between items-center">
          {isHomePage && (
            <nav
              className="bg-accent/30 rounded-full backdrop-blur-md border border-navigation/10"
              onMouseLeave={() => setHoveredId(null)}
            >
              <ul className="flex relative">
                {NAV_ITEMS.map((item) => (
                  <li
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setHoveredId(item.id)}
                  >
                    <a
                      href={`#${item.id}`}
                      className="relative z-10 flex items-center px-2.5 h-11"
                    >
                      {t(item.label)}
                    </a>
                    <AnimatePresence>
                      {hoveredId === item.id && (
                        <motion.div
                          layoutId="nav-hover-pill"
                          className="absolute inset-0 bg-accent/30 rounded-full"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{
                            type: 'spring',
                            bounce: 0.2,
                            duration: 0.4,
                          }}
                        />
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {!isHomePage && <BackButton onClick={onBack} label={t('back')} />}

          <Switches />
        </div>
      </Container>
    </header>
  );
};
