import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Bot, BarChart3, MessageSquareText, CalendarCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 bg-gray-50 dark:bg-gray-950">
        <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-primary-200/40 dark:bg-primary-900/40 blur-[120px]" />
        <div className="absolute top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-300/30 dark:bg-blue-900/30 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="w-full lg:w-1/2 flex flex-col items-center text-center lg:items-start lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-500 mb-6 shadow-sm"
            >
              <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
              The Future of Service Businesses
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl lg:text-6xl font-display font-extrabold text-gray-900 dark:text-white leading-[1.1] mb-6"
            >
              Stop Losing Leads. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-400">
                Start Automating Growth.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg text-gray-600 dark:text-gray-400 dark:text-gray-500 mb-8 max-w-xl leading-relaxed"
            >
              We build AI Agents and Automation Systems that instantly respond to leads, recover missed calls, automate follow-ups, and book appointments 24/7.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.15, delayChildren: 0.3 }
                }
              }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <motion.a
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#book"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-3.5 rounded-full text-base font-semibold transition-colors shadow-lg hover:shadow-primary-500/25 group"
              >
                Book Free Strategy Call
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#services"
                className="w-full sm:w-auto flex items-center justify-center bg-white dark:bg-gray-900 hover:bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 px-8 py-3.5 rounded-full text-base font-semibold transition-colors hover:border-gray-300 dark:border-gray-600"
              >
                See Solutions
              </motion.a>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-10 flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500 font-medium"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-primary-600"><Bot size={16} /></div>
                24/7 AI Agents
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600"><BarChart3 size={16} /></div>
                More Revenue
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full lg:w-1/2 relative"
          >
            {/* Dashboard Mockup */}
            <div className="relative rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-2xl shadow-gray-200/50 p-6 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-blue-300" />
              
              <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-4 mb-6">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Automation Command Center</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">Live AI Activity</p>
                </div>
                <div className="flex gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-gray-200" />
                  <div className="w-2.5 h-2.5 rounded-full bg-gray-200" />
                  <div className="w-2.5 h-2.5 rounded-full bg-gray-200" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-primary-50 dark:bg-primary-900/30 rounded-xl p-4 border border-primary-100 dark:border-primary-800">
                  <div className="text-primary-600 mb-2"><MessageSquareText size={20} /></div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">142</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400 dark:text-gray-500 font-medium">Leads Engaged (Today)</div>
                </div>
                <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                  <div className="text-green-600 mb-2"><CalendarCheck size={20} /></div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">28</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400 dark:text-gray-500 font-medium">Meetings Booked</div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Recent AI Actions</div>
                {[
                  { text: "Responded to inquiry from Smith Roofing", time: "Just now", icon: Bot, color: "text-blue-600", bg: "bg-blue-100" },
                  { text: "Recovered missed call from (555) 019-2831", time: "2 min ago", icon: MessageSquareText, color: "text-purple-600", bg: "bg-purple-100" },
                  { text: "Booked consultation for Dental Cleaning", time: "15 min ago", icon: CalendarCheck, color: "text-green-600", bg: "bg-green-100" },
                ].map((action, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:bg-gray-950 transition-colors">
                    <div className={`w-8 h-8 rounded-full ${action.bg} flex items-center justify-center ${action.color}`}>
                      <action.icon size={14} />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-800 dark:text-gray-200">{action.text}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">{action.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Element */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -right-6 top-1/4 bg-white dark:bg-gray-900 p-4 rounded-xl shadow-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <Bot size={20} />
              </div>
              <div>
                <div className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500 font-medium">AI Agent</div>
                <div className="text-sm font-bold text-gray-900 dark:text-white">Appointment Confirmed</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
