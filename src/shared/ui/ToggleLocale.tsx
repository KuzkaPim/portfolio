'use client';

import { useSearchParams } from 'next/navigation';
import { useLocale } from 'next-intl';
import { useTransition } from 'react';
import { usePathname, useRouter } from '@/src/i18n/navigation';

export interface ToggleLocaleProps {
  keepMenuOpen?: boolean;
}

export const ToggleLocale = ({ keepMenuOpen = false }: ToggleLocaleProps) => {
  const [isPending, startTransition] = useTransition();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const toggleLocale = () => {
    if (isPending) return;

    const nextLocale = locale === 'en' ? 'ru' : 'en';
    const currentParams = new URLSearchParams(searchParams.toString());

    if (keepMenuOpen) currentParams.set('menu', 'open');

    const query = currentParams.toString();
    const queryString = query ? `?${query}` : '';
    const { hash } = window.location;

    startTransition(() => {
      router.replace(`${pathname}${queryString}${hash}`, {
        locale: nextLocale,
        scroll: false,
      });
    });
  };

  const isRussian = locale === 'ru';

  return (
    <button
      type="button"
      onClick={toggleLocale}
      className={`
        relative flex items-center text-sm text-navigation rounded-full
        backdrop-blur-md border border-navigation/10 cursor-pointer
        transition-all duration-250
        bg-accent/30
        [@media(hover:hover)]:hover:bg-accent/50
        active:scale-98
      `}
    >
      <div
        className={`flex items-center justify-center size-11 rounded-full transition-colors duration-250 p-2.5 ${isRussian ? 'bg-accent/15' : 'text-navigation/60'}`}
      >
        РУ
      </div>

      <div
        className={`flex items-center justify-center size-11 rounded-full transition-colors duration-250 p-2.5 ${!isRussian ? 'bg-accent/15' : 'text-navigation/60'}`}
      >
        EN
      </div>
    </button>
  );
};
