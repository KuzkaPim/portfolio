'use client';

import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { useEffect, useRef, useState } from 'react';
import { CgDarkMode } from 'react-icons/cg';
import { HiOutlineComputerDesktop } from 'react-icons/hi2';
import { IoMoonOutline, IoSunnyOutline } from 'react-icons/io5';
import { useToggle } from '../hooks';
import { cn } from '../lib';

type Theme = 'system' | 'light' | 'dark';

export const ToggleTheme = () => {
  const { setTheme, theme } = useTheme();
  const t = useTranslations('theme');

  const [isMounted, setIsMounted] = useState(false);
  const [isThemeOpen, toggleThemeOpen, setIsThemeOpen] = useToggle(false);

  const selectTheme = (theme: Theme) => {
    setTheme(theme);
    setIsThemeOpen(false);
  };

  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsThemeOpen(false);
    };

    const onClick = (e: MouseEvent) => {
      if (!containerRef.current) return;
      if (containerRef.current.contains(e.target as Node)) return;
      setIsThemeOpen(false);
    };

    const onScroll = () => setIsThemeOpen(false);

    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
    };
  }, [setIsThemeOpen]);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={toggleThemeOpen}
        className="text-navigation flex items-center justify-center size-11 rounded-full bg-accent/30 hover:bg-accent/50 border border-navigation/10 cursor-pointer backdrop-blur-md transition-colors duration-250 p-2.5"
        aria-label={t('menuButton')}
        aria-expanded={isThemeOpen}
      >
        {!isMounted && <CgDarkMode aria-hidden className="size-full" />}

        {isMounted && theme === 'system' && (
          <HiOutlineComputerDesktop aria-hidden className="size-full" />
        )}

        {isMounted && theme === 'light' && (
          <IoSunnyOutline aria-hidden className="size-full" />
        )}

        {isMounted && theme === 'dark' && (
          <IoMoonOutline aria-hidden className="size-full" />
        )}
      </button>

      <div
        inert={!isThemeOpen}
        className={cn(
          'absolute w-11 bg-accent/30 right-0 top-13 backdrop-blur-md border border-navigation/10 rounded-full shadow-md text-navigation flex flex-col',
          isThemeOpen
            ? 'translate-y-0 translate-x-0 scale-100 animate-bump-bottom pointer-events-auto'
            : '-translate-y-8 translate-x-16 scale-0 pointer-events-none'
        )}
      >
        <button
          className={cn(
            'transition-colors duration-250 cursor-pointer hover:bg-accent/15 rounded-full p-2.5',
            isMounted && theme === 'system' && 'bg-accent/15'
          )}
          type="button"
          onClick={() => selectTheme('system')}
          aria-label={t('system')}
        >
          <HiOutlineComputerDesktop aria-hidden className="size-full" />
        </button>

        <button
          className={cn(
            'transition-colors duration-250 cursor-pointer hover:bg-accent/15 rounded-full p-2.5',
            isMounted && theme === 'light' && 'bg-accent/15'
          )}
          type="button"
          onClick={() => selectTheme('light')}
          aria-label={t('light')}
        >
          <IoSunnyOutline aria-hidden className="size-full" />
        </button>

        <button
          className={cn(
            'transition-colors duration-250 cursor-pointer hover:bg-accent/15 rounded-full p-2.5',
            isMounted && theme === 'dark' && 'bg-accent/15'
          )}
          type="button"
          onClick={() => selectTheme('dark')}
          aria-label={t('dark')}
        >
          <IoMoonOutline aria-hidden className="size-full" />
        </button>
      </div>
    </div>
  );
};
