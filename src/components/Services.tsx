import React from 'react';
import { Bot, PhoneMissed, Calendar, Headset, Star, ArrowRightLeft } from 'lucide-react';

const services = [
  {
    title: 'AI Lead Follow-Up Agent',
    description: 'Automatically responds to new leads within seconds, ensuring no inquiry goes cold.',
    icon: Bot,
    color: 'text-blue-600',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    border: 'border-blue-100 dark:border-blue-800',
  },
  {
    title: 'Missed Call Recovery System',
    description: 'Automatically sends a personalized SMS when a call is missed, capturing the lead instantly.',
    icon: PhoneMissed,
    color: 'text-rose-600',
    bg: 'bg-rose-50 dark:bg-rose-900/20',
    border: 'border-rose-100 dark:border-rose-800',
  },
  {
    title: 'AI Appointment Booking Agent',
    description: 'Books appointments seamlessly via chat or SMS and sends automated reminders.',
    icon: Calendar,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    border: 'border-emerald-100 dark:border-emerald-800',
  },
  {
    title: 'AI Customer Support Agent',
    description: 'Answers common customer questions 24/7, reducing your manual workload.',
    icon: Headset,
    color: 'text-indigo-600',
    bg: 'bg-indigo-50 dark:bg-indigo-900/20',
    border: 'border-indigo-100 dark:border-indigo-800',
  },
  {
    title: 'AI Review Generation System',
    description: 'Automates custom review requests post-service and manages reputation.',
    icon: Star,
    color: 'text-amber-500',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    border: 'border-amber-100 dark:border-amber-800',
  },
  {
    title: 'Reactivation Campaigns',
    description: 'Reconnects with old leads and previous customers to generate new revenue.',
    icon: ArrowRightLeft,
    color: 'text-purple-600',
    bg: 'bg-purple-50 dark:bg-purple-900/20',
    border: 'border-purple-100 dark:border-purple-800',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white dark:bg-gray-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-3">Our Core Solutions</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-white mb-4">
            AI Built for Service Businesses
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-400 dark:text-gray-500">
            We deploy intelligent, automated systems tailored to eliminate manual tasks and drive revenue growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:border-gray-200 dark:border-gray-700 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-xl ${service.bg} ${service.color} ${service.border} border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon size={28} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{service.title}</h4>
              <p className="text-gray-600 dark:text-gray-400 dark:text-gray-500 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
