import React from 'react';

export default function FinalCTA() {
  return (
    <section className="py-24 bg-white dark:bg-gray-900 relative overflow-hidden border-b border-gray-100 dark:border-gray-800">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-50 dark:bg-primary-900/30 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-extrabold text-gray-900 dark:text-white mb-6">
          Ready to Automate Your Business?
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-400 dark:text-gray-500 mb-10 max-w-2xl mx-auto">
          Join the forward-thinking service companies that are scaling without adding headcount. Stop losing leads today.
        </p>
        <a
          href="#book"
          className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-10 py-4 rounded-full text-lg font-bold transition-all shadow-xl hover:shadow-primary-500/25 active:scale-95"
        >
          Book Free Strategy Call
        </a>
      </div>
    </section>
  );
}
