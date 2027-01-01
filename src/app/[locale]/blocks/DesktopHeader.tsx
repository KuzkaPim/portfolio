'use client';

import { useTranslations } from 'next-intl';
import { useHoverPill } from '@/src/shared/hooks';
import { BackButton, Container, HoverPill, Switches } from '@/src/shared/ui';
import { NAV_ITEMS } from '../constants';

interface DesktopHeaderProps {
  isHomePage: boolean;
  onBack: () => void;
}

export const DesktopHeader = ({ isHomePage, onBack }: DesktopHeaderProps) => {
  const t = useTranslations('nav');
  const { pill, showPill, hidePill } = useHoverPill();

  return (
    <header className="text-navigation text-md hidden lg:block sticky my-2 top-2 z-20">
      <Container>
        <div className="flex justify-between items-center">
          {isHomePage && (
            <nav
              className="relative bg-accent/30 rounded-full backdrop-blur-md border border-navigation/10"
              onMouseLeave={hidePill}
            >
              <HoverPill pill={pill} />
              <ul className="flex">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id} onMouseEnter={showPill}>
                    <a
                      href={`#${item.id}`}
                      className="relative z-10 flex items-center px-2.5 h-11"
                    >
                      {t(item.label)}
                    </a>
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
