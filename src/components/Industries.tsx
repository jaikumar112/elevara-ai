import React from 'react';
import { Home, Sparkles, Stethoscope, Building2 } from 'lucide-react';

const industries = [
  {
    title: 'Roofing Companies',
    description: 'Generate more estimates and recover missed opportunities while your crew is on the roof.',
    icon: Home,
    image: 'https://images.unsplash.com/photo-1631541909062-731ff2150124?q=80&w=600&h=400&fit=crop',
  },
  {
    title: 'Commercial Cleaning',
    description: 'Automate incoming inquiries and schedule site visits without interrupting your operations.',
    icon: Sparkles,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&h=400&fit=crop',
  },
  {
    title: 'Dental Clinics',
    description: 'Reduce no-shows and seamlessly automate appointment reminders for patients.',
    icon: Stethoscope,
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=600&h=400&fit=crop',
  },
  {
    title: 'Real Estate Agencies',
    description: 'Qualify leads instantly and book property consultations automatically, any time of day.',
    icon: Building2,
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=600&h=400&fit=crop',
  },
];

export default function Industries() {
  return (
    <section id="industries" className="py-24 bg-gray-50 dark:bg-gray-950 border-y border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-3">Who We Serve</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-white mb-4">
            Specialized for Your Industry
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-400 dark:text-gray-500">
            We don't build generic bots. We build tailored AI systems designed to solve industry-specific bottlenecks.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {industries.map((industry, index) => (
            <div key={index} className="flex flex-col sm:flex-row bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="sm:w-2/5 h-48 sm:h-auto relative">
                <img src={industry.image} alt={industry.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent sm:bg-gradient-to-r" />
                <div className="absolute bottom-4 left-4 sm:top-4 sm:bottom-auto text-white">
                  <industry.icon size={24} />
                </div>
              </div>
              <div className="p-6 sm:w-3/5 flex flex-col justify-center">
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{industry.title}</h4>
                <p className="text-gray-600 dark:text-gray-400 dark:text-gray-500">{industry.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
