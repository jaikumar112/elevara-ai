/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import Services from './components/Services';
import Industries from './components/Industries';
import HowItWorks from './components/HowItWorks';
import Results from './components/Results';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import BookingForm from './components/BookingForm';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  React.useEffect(() => {
    // Default to dark mode when mounted based on preference
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen font-sans transition-colors duration-300">
      <Navigation />
      
      <main>
        <Hero />
        <TrustedBy />
        <Services />
        <Industries />
        <HowItWorks />
        <Results />
        <Testimonials />
        <FAQ />
        <FinalCTA />
        <BookingForm />
      </main>

      <Footer />
    </div>
  );
}
