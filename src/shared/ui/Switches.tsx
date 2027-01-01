import { ToggleLocale, type ToggleLocaleProps } from './ToggleLocale';
import { ToggleTheme } from './ToggleTheme';

export const Switches = ({ keepMenuOpen }: ToggleLocaleProps) => {
  return (
    <div className="flex gap-2">
      <ToggleLocale keepMenuOpen={keepMenuOpen} />
      <ToggleTheme />
    </div>
  );
};
