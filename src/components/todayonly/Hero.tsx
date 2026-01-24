import React from 'react';
import { Sparkles, RefreshCw, Shield, Zap } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-12">
      {/* Main content */}
      <div className="text-center max-w-xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          <span>A calmer way to do today</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 dark:text-slate-100 mb-4 leading-tight">
          Tasks that exist{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-600">
            only for today
          </span>
        </h1>

        {/* Subtext */}
        <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
          No history. No pressure. Just focus.
        </p>

        {/* CTA */}
        <button
          onClick={onGetStarted}
          className="px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5"
        >
          Start your day
        </button>

        {/* Hint */}
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
          Tasks reset every day. Nothing is saved.
        </p>
      </div>

      {/* Features */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto w-full">
        <div className="text-center p-6 rounded-xl bg-slate-50 dark:bg-slate-800/50">
          <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
            <RefreshCw className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-2">Fresh Start Daily</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Every morning begins clean. No guilt from yesterday.
          </p>
        </div>

        <div className="text-center p-6 rounded-xl bg-slate-50 dark:bg-slate-800/50">
          <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
            <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-2">100% Private</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No accounts. No cloud. Data stays on your device.
          </p>
        </div>

        <div className="text-center p-6 rounded-xl bg-slate-50 dark:bg-slate-800/50">
          <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
            <Zap className="w-6 h-6 text-amber-600 dark:text-amber-400" />
          </div>
          <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-2">Zero Friction</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No signup. No setup. Just open and start.
          </p>
        </div>
      </div>

      {/* Philosophy */}
      <div className="mt-16 max-w-lg mx-auto text-center">
        <p className="text-slate-500 dark:text-slate-400 italic leading-relaxed">
          "Most todo apps make you feel bad about what you didn't do. 
          TodayOnly lets you focus on what matters right now."
        </p>
      </div>
    </div>
  );
};

export default Hero;
