'use client';

import { useSearchParams } from 'next/navigation';
import { type Locale, useLocale, useTranslations } from 'next-intl';
import { useTransition } from 'react';
import { usePathname, useRouter } from '@/src/i18n/navigation';
import { routing } from '@/src/i18n/routing';
import { useHoverPill } from '../hooks';
import { HoverPill } from './HoverPill';

export interface ToggleLocaleProps {
  keepMenuOpen?: boolean;
}

export const ToggleLocale = ({ keepMenuOpen = false }: ToggleLocaleProps) => {
  const [isPending, startTransition] = useTransition();
  const currentLocale = useLocale();
  const { locales } = routing;
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const t = useTranslations('locale');
  const { pill, showPill, hidePill } = useHoverPill();

  const selectLocale = (locale: Locale) => {
    if (isPending || locale === currentLocale) return;

    const currentParams = new URLSearchParams(searchParams.toString());

    if (keepMenuOpen) currentParams.set('menu', 'open');

    const query = currentParams.toString();
    const queryString = query ? `?${query}` : '';
    const { hash } = window.location;

    startTransition(() => {
      router.replace(`${pathname}${queryString}${hash}`, {
        locale,
        scroll: false,
      });
    });
  };

  return (
    <fieldset
      aria-label={t('groupLabel')}
      onMouseLeave={hidePill}
      className="relative flex items-center text-sm text-navigation rounded-full backdrop-blur-md border border-navigation/10 bg-accent/30"
    >
      <HoverPill pill={pill} />

      {locales.map((locale) => (
        <button
          key={locale}
          type="button"
          aria-label={t(`${locale}Label`)}
          aria-pressed={currentLocale === locale}
          onClick={() => selectLocale(locale)}
          onMouseEnter={showPill}
          className={`relative z-10 flex cursor-pointer items-center justify-center size-11 rounded-full ${currentLocale === locale ? 'bg-accent/15' : 'text-navigation/60'}`}
        >
          {t(locale)}
        </button>
      ))}
    </fieldset>
  );
};
