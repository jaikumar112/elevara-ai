import React from 'react';
import { Bot, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-800 pb-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary-500 text-white p-2 rounded-xl flex items-center justify-center">
                <Bot size={24} />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight">
                Elevara AI
              </span>
            </div>
            <p className="text-gray-400 dark:text-gray-500 text-sm max-w-sm mb-6 leading-relaxed">
              We help service businesses automate lead management, communications, and operations to increase revenue and build scalable systems.
            </p>
            <div className="flex items-center gap-4 text-gray-400 dark:text-gray-500 text-sm">
              <span className="flex items-center gap-2"><Mail size={16} /> hello@elevara.ai</span>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-gray-50">Solutions</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-gray-400 dark:text-gray-500 hover:text-primary-400 text-sm transition-colors">Lead Integration</a></li>
              <li><a href="#services" className="text-gray-400 dark:text-gray-500 hover:text-primary-400 text-sm transition-colors">Missed Call Recovery</a></li>
              <li><a href="#services" className="text-gray-400 dark:text-gray-500 hover:text-primary-400 text-sm transition-colors">AI Appointment Booking</a></li>
              <li><a href="#services" className="text-gray-400 dark:text-gray-500 hover:text-primary-400 text-sm transition-colors">Customer Support Bots</a></li>
              <li><a href="#services" className="text-gray-400 dark:text-gray-500 hover:text-primary-400 text-sm transition-colors">Review Automation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-gray-50">Industries & Info</h4>
            <ul className="space-y-3">
              <li><a href="#industries" className="text-gray-400 dark:text-gray-500 hover:text-primary-400 text-sm transition-colors">Roofing</a></li>
              <li><a href="#industries" className="text-gray-400 dark:text-gray-500 hover:text-primary-400 text-sm transition-colors">Commercial Cleaning</a></li>
              <li><a href="#industries" className="text-gray-400 dark:text-gray-500 hover:text-primary-400 text-sm transition-colors">Dental Clinics</a></li>
              <li><a href="#industries" className="text-gray-400 dark:text-gray-500 hover:text-primary-400 text-sm transition-colors">Real Estate</a></li>
              <li><a href="#faq" className="text-gray-400 dark:text-gray-500 hover:text-primary-400 text-sm transition-colors">FAQ</a></li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 dark:text-gray-400 dark:text-gray-500 text-sm">
          <p>&copy; {currentYear} Elevara AI. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
