import React from 'react';
import { Home, Sparkles, Stethoscope, Building2, Wrench, ShieldCheck } from 'lucide-react';

const partners = [
  { name: 'Apex Roofing', icon: Home },
  { name: 'PureClean Commercial', icon: Sparkles },
  { name: 'Bright Smiles Dental', icon: Stethoscope },
  { name: 'Prime Real Estate', icon: Building2 },
  { name: 'Elite HVAC Services', icon: Wrench },
  { name: 'SecureTech Solutions', icon: ShieldCheck },
];

export default function TrustedBy() {
  // Duplicate partners to create a seamless infinite loop
  const duplicatedPartners = [...partners, ...partners, ...partners];

  return (
    <section className="py-10 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <p className="text-center text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
          Trusted by 500+ Service Businesses
        </p>
      </div>
      
      <div className="relative w-full overflow-hidden flex">
        {/* Left Gradient Fade */}
        <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-white dark:from-gray-900 to-transparent z-10" />
        
        <div className="animate-marquee flex items-center gap-16 py-4 px-8">
          {duplicatedPartners.map((partner, index) => (
            <div 
              key={index} 
              className="flex items-center gap-3 text-gray-400 dark:text-gray-500 grayscale opacity-70 hover:opacity-100 hover:grayscale-0 transition-all duration-300"
            >
              <partner.icon size={24} />
              <span className="font-display font-bold text-xl whitespace-nowrap">{partner.name}</span>
            </div>
          ))}
        </div>

        {/* Right Gradient Fade */}
        <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-white dark:from-gray-900 to-transparent z-10" />
      </div>
    </section>
  );
}
