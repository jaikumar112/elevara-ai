import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "Elevara AI completely transformed how we handle incoming leads. We no longer lose jobs because we were tied up on a roof and missed a call.",
    name: "James Wilson",
    role: "Owner, Apex Roofing",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&h=200&fit=crop"
  },
  {
    quote: "The automated appointment booking agent has reduced our front desk's workload by 40%. It's like having an extra full-time employee who never sleeps.",
    name: "Dr. Sarah Jenkins",
    role: "Lead Dentist, Bright Smiles Clinic",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&h=200&fit=crop"
  },
  {
    quote: "We were skeptical about AI, but the ROI has been incredible. Real estate moves fast, and our AI ensures we reach out to prospects within seconds.",
    name: "Michael Chen",
    role: "Broker, Prime Real Estate",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&fit=crop"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-3">Client Success</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-white mb-4">
            Trusted by Service Professionals
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col h-full">
              <div className="flex text-amber-400 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <blockquote className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 flex-grow">
                "{testimonial.quote}"
              </blockquote>
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border border-gray-200 dark:border-gray-700"
                />
                <div>
                  <div className="font-bold text-gray-900 dark:text-white text-sm">{testimonial.name}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
