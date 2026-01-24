import React from 'react';
import { Shield, Coffee, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="mt-auto py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Privacy notice */}
        <div className="flex items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-4">
          <Shield className="w-4 h-4" />
          <span>All data stays on your device. No tracking. No accounts.</span>
        </div>

        {/* Support section */}
        <div className="text-center mb-6">
          <a
            href="https://ko-fi.com/lakmuthudodamwalage"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 hover:bg-amber-100 dark:hover:bg-amber-900/30 rounded-xl transition-colors"
          >
            <Coffee className="w-4 h-4" />
            <span>If TodayOnly helps your day, you can support it</span>
          </a>
        </div>

        {/* Bottom links */}
        <div className="flex items-center justify-center gap-4 text-xs text-slate-400 dark:text-slate-500">
          <span className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-400" /> for focus
          </span>
          <span>•</span>
          <span>&copy; {new Date().getFullYear()} TodayOnly</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
