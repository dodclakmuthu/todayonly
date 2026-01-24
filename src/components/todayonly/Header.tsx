import React from 'react';
import { useTheme } from '@/components/theme-provider';
import { Sun, Moon, Coffee, Info } from 'lucide-react';

interface HeaderProps {
  onShowAbout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onShowAbout }) => {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    if (theme === 'dark') {
      setTheme('light');
    } else if (theme === 'light') {
      setTheme('dark');
    } else {
      // If system, check current preference and toggle opposite
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(isDark ? 'light' : 'dark');
    }
  };

  const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
      <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-sm">
            <span className="text-white font-bold text-sm">T</span>
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-slate-800 dark:text-slate-100 leading-tight">TodayOnly</span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 leading-tight hidden sm:block">Focus on today</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Buy Me a Coffee */}
          <a
            href="https://ko-fi.com/lakmuthudodamwalage"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-sm text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 hover:bg-amber-100 dark:hover:bg-amber-900/30 rounded-lg transition-colors"
            aria-label="Support TodayOnly"
          >
            <Coffee className="w-4 h-4" />
            <span>Support</span>
          </a>

          {/* Mobile coffee icon */}
          <a
            href="https://ko-fi.com/lakmuthudodamwalage"
            target="_blank"
            rel="noopener noreferrer"
            className="sm:hidden p-2 rounded-lg text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
            aria-label="Support TodayOnly"
          >
            <Coffee className="w-5 h-5" />
          </a>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
