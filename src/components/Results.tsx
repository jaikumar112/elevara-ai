import React from 'react';
import { Zap, Clock, TrendingUp, HandCoins, CheckCircle2 } from 'lucide-react';

const results = [
  { text: 'Faster Lead Response', icon: Zap },
  { text: 'More Appointments Booked', icon: CheckCircle2 },
  { text: 'Fewer Missed Opportunities', icon: TrendingUp },
  { text: 'Less Manual Work', icon: Clock },
  { text: 'Increased Revenue', icon: HandCoins },
];

export default function Results() {
  return (
    <section id="results" className="py-24 bg-primary-900 text-white relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary-500 blur-[80px]" />
        <div className="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-blue-400 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-primary-300 font-semibold tracking-wide uppercase text-sm mb-3">The Impact</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold mb-6 leading-tight">
              Transform Your Business Performance
            </h3>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed max-w-lg">
              When you implement Elevara AI, you're not just adding software. You're adding a tireless digital workforce dedicated to your growth.
            </p>
            
            <a
              href="#book"
              className="inline-flex items-center justify-center bg-white dark:bg-gray-900 hover:bg-gray-50 dark:bg-gray-950 text-primary-900 px-8 py-3.5 rounded-full text-base font-bold transition-all shadow-lg active:scale-95"
            >
              See It In Action
            </a>
          </div>

          <div className="lg:w-1/2 w-full">
            <div className="bg-white/10 dark:bg-gray-900/50 backdrop-blur-lg border border-white/20 rounded-2xl p-8 sm:p-10">
              <h4 className="text-2xl font-bold mb-8 text-center lg:text-left">Businesses Can Expect:</h4>
              <ul className="space-y-6">
                {results.map((result, index) => (
                  <li key={index} className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center border border-primary-400/30">
                      <result.icon size={20} className="text-primary-300" />
                    </div>
                    <span className="text-xl font-medium">{result.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
