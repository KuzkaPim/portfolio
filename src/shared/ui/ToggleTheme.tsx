'use client';

import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { useEffect, useRef, useState } from 'react';
import { CgDarkMode } from 'react-icons/cg';
import { HiOutlineComputerDesktop } from 'react-icons/hi2';
import { IoMoonOutline, IoSunnyOutline } from 'react-icons/io5';
import { useHoverPill, useToggle } from '../hooks';
import { cn } from '../lib';
import { HoverPill } from './HoverPill';

const THEME_OPTIONS = [
  { value: 'system', Icon: HiOutlineComputerDesktop },
  { value: 'light', Icon: IoSunnyOutline },
  { value: 'dark', Icon: IoMoonOutline },
] as const;

type Theme = (typeof THEME_OPTIONS)[number]['value'];

export const ToggleTheme = () => {
  const { setTheme, theme } = useTheme();
  const t = useTranslations('theme');

  const [isMounted, setIsMounted] = useState(false);
  const [isThemeOpen, toggleThemeOpen, setIsThemeOpen] = useToggle(false);

  const { pill, showPill, hidePill } = useHoverPill();

  const CurrentIcon =
    (isMounted && THEME_OPTIONS.find(({ value }) => value === theme)?.Icon) ||
    CgDarkMode;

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
        <CurrentIcon aria-hidden className="size-5.5" />
      </button>

      <fieldset
        aria-label={t('menuButton')}
        inert={!isThemeOpen}
        onMouseLeave={hidePill}
        className={cn(
          'absolute w-11 bg-accent/30 right-0 top-13 backdrop-blur-md border border-navigation/10 rounded-full shadow-md text-navigation flex flex-col',
          isThemeOpen
            ? 'translate-y-0 translate-x-0 scale-100 animate-bump-bottom pointer-events-auto'
            : '-translate-y-8 translate-x-16 scale-0 pointer-events-none'
        )}
      >
        <HoverPill pill={pill} />

        {THEME_OPTIONS.map(({ value, Icon }) => (
          <button
            key={value}
            className={cn(
              'relative z-10 cursor-pointer rounded-full p-2.5',
              isMounted && theme === value && 'bg-accent/15'
            )}
            type="button"
            onClick={() => selectTheme(value)}
            onMouseEnter={showPill}
            aria-label={t(value)}
            aria-pressed={isMounted && value === theme}
          >
            <Icon aria-hidden className="size-5.5" />
          </button>
        ))}
      </fieldset>
    </div>
  );
};
