import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const faqs = [
  {
    question: "What is AI Automation?",
    answer: "AI Automation involves using intelligent software agents to handle repetitive, manual tasks like responding to leads, booking appointments, and following up with customers. It works 24/7, responds instantly, and integrates with your existing tools."
  },
  {
    question: "How long does implementation take?",
    answer: "Most custom AI systems are fully built, tested, and deployed within 2 to 4 weeks, depending on the complexity of your current workflows and required integrations."
  },
  {
    question: "Do I need special software?",
    answer: "No. Our solutions are designed to integrate seamlessly into the tools you already use (like GoHighLevel, HubSpot, Salesforce, or standard calendars). We handle all the technical heavy lifting."
  },
  {
    question: "Can it integrate with my CRM?",
    answer: "Yes, our systems integrate beautifully with almost all modern CRMs. We use robust APIs and automation platforms like n8n to ensure data flows perfectly between your new AI agents and your existing database."
  },
  {
    question: "How much does it cost?",
    answer: "We offer custom packages based on your specific needs, ranging from simple missed-call text-back systems to complete AI customer service deployments. Book a strategy call so we can assess your situation and provide an accurate quote."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 dark:text-gray-500">
            Everything you need to know about implementing AI in your service business.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={`border rounded-2xl transition-colors duration-200 ${isOpen ? 'border-primary-200 dark:border-primary-700 bg-primary-50/50 dark:bg-primary-900/40' : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:border-gray-300 dark:border-gray-600'}`}
              >
                <button
                  className="w-full flex items-center justify-between p-6 text-left"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="font-semibold text-gray-900 dark:text-white text-lg pr-8">{faq.question}</span>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-primary-100 dark:bg-primary-900/50 text-primary-600' : 'bg-gray-100 text-gray-500 dark:text-gray-400 dark:text-gray-500'}`}>
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-gray-600 dark:text-gray-400 dark:text-gray-500 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  );
}
