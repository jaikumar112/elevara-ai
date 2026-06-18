import React from 'react';
import { Calendar, Search, Settings, Rocket } from 'lucide-react';

const steps = [
  {
    num: '01',
    title: 'Book a Free Strategy Call',
    description: 'We align on your goals, current bottlenecks, and how AI can directly impact your bottom line.',
    icon: Calendar,
  },
  {
    num: '02',
    title: 'We Analyze Your Workflow',
    description: 'Our team maps out your exact customer journey to identify the highest ROI automation opportunities.',
    icon: Search,
  },
  {
    num: '03',
    title: 'We Build Your AI System',
    description: 'We custom-build, integrate, and test intelligent systems specifically for your business operations.',
    icon: Settings,
  },
  {
    num: '04',
    title: 'Your Business Runs Smarter',
    description: 'Launch the system and watch your business capture more leads, book more calls, and reclaim lost time.',
    icon: Rocket,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-3">Implementation</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-white mb-4">
            How It Works
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-400 dark:text-gray-500">
            A streamlined four-step process to transform your agency from manual to automated.
          </p>
        </div>

        <div className="relative">
          {/* Connector Line hidden on mobile, visible on lg */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 bg-white dark:bg-gray-900 rounded-full border-8 border-gray-50 flex items-center justify-center mb-6 shadow-sm group-hover:border-primary-50 group-hover:scale-105 transition-all">
                  <step.icon size={32} className="text-primary-600" />
                </div>
                <div className="text-primary-600 font-display font-bold text-lg mb-2">Step {step.num}</div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{step.title}</h4>
                <p className="text-gray-600 dark:text-gray-400 dark:text-gray-500 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
