import { FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from '../../lib/useTheme.js';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const Icon = theme === 'dark' ? FiSun : FiMoon;
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Use the light theme' : 'Use the dark theme'}
      className="inline-flex h-11 w-11 items-center justify-center rounded-md transition-colors duration-150 hover:bg-foreground/10"
    >
      <Icon aria-hidden="true" size={20} />
    </button>
  );
}
