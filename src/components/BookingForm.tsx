import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    businessType: '',
    leads: '',
    challenge: '',
    date: '',
    time: '',
    notes: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string) => {
    const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
  };

  const validateField = (name: string, value: string) => {
    let error = '';
    if (name === 'name' || name === 'company' || name === 'businessType' || name === 'leads' || name === 'challenge') {
      if (!value.trim()) error = 'This field is required';
    } else if (name === 'email') {
      if (!value.trim()) error = 'Email is required';
      else if (!validateEmail(value)) error = 'Please enter a valid email address';
    } else if (name === 'phone') {
      if (!value.trim()) error = 'Phone number is required';
      else if (!validatePhone(value)) error = 'Please enter a valid phone number (min 10 digits)';
    }
    
    setErrors(prev => ({ ...prev, [name]: error }));
    return error === '';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      validateField(name, value);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    validateField(name, value);
  };

  const isFormValid = () => {
    const requiredFields = ['name', 'email', 'company', 'phone', 'businessType', 'leads', 'challenge'];
    const hasEmptyRequired = requiredFields.some(field => !formData[field as keyof typeof formData]);
    const hasErrors = Object.values(errors).some(err => err !== '');
    return !hasEmptyRequired && !hasErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let isValid = true;
    Object.keys(formData).forEach(key => {
      const fieldValid = validateField(key, formData[key as keyof typeof formData]);
      if (!fieldValid && ['name', 'email', 'company', 'phone', 'businessType', 'leads', 'challenge'].includes(key)) {
        isValid = false;
      }
      setTouched(prev => ({ ...prev, [key]: true }));
    });

    if (isValid) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <section id="book" className="py-24 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-900 p-10 md:p-16 rounded-3xl shadow-xl text-center border border-gray-100 dark:border-gray-800"
          >
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={40} />
            </div>
            <h3 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-4">Request Received</h3>
            <p className="text-lg text-gray-600 dark:text-gray-400 dark:text-gray-500 mb-8 max-w-lg mx-auto">
              Thank you for booking a strategy call with Elevara AI. Our team will contact you shortly to confirm your appointment.
            </p>
            <button 
              onClick={() => setSubmitted(false)}
              className="text-primary-600 font-medium hover:text-primary-700"
            >
              Submit another request
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="book" className="py-24 bg-gray-50 dark:bg-gray-950 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-100/50 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[100px] -z-10 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 dark:text-white mb-4">
            Book Your Free Strategy Call
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 dark:text-gray-500 max-w-2xl mx-auto">
            Let's discover exactly how much time and money AI can save your business. Fill out the form below to secure your spot.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800 p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name *</label>
                <input required name="name" value={formData.name} onChange={handleChange} onBlur={handleBlur} type="text" className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-200 dark:border-gray-700 focus:ring-primary-500 focus:border-primary-500'} focus:ring-2 outline-none transition-all`} placeholder="John Doe" />
                {errors.name && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Address *</label>
                <input required name="email" value={formData.email} onChange={handleChange} onBlur={handleBlur} type="email" className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-200 dark:border-gray-700 focus:ring-primary-500 focus:border-primary-500'} focus:ring-2 outline-none transition-all`} placeholder="john@example.com" />
                {errors.email && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.email}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Company Name *</label>
                <input required name="company" value={formData.company} onChange={handleChange} onBlur={handleBlur} type="text" className={`w-full px-4 py-3 rounded-xl border ${errors.company ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-200 dark:border-gray-700 focus:ring-primary-500 focus:border-primary-500'} focus:ring-2 outline-none transition-all`} placeholder="Apex Services" />
                {errors.company && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.company}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone Number *</label>
                <input required name="phone" value={formData.phone} onChange={handleChange} onBlur={handleBlur} type="tel" className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-200 dark:border-gray-700 focus:ring-primary-500 focus:border-primary-500'} focus:ring-2 outline-none transition-all`} placeholder="(555) 000-0000" />
                {errors.phone && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.phone}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Business Type *</label>
                <select required name="businessType" value={formData.businessType} onChange={handleChange} onBlur={handleBlur} className={`w-full px-4 py-3 rounded-xl border ${errors.businessType ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-200 dark:border-gray-700 focus:ring-primary-500 focus:border-primary-500'} focus:ring-2 outline-none transition-all bg-white dark:bg-gray-900`}>
                  <option value="">Select Industry...</option>
                  <option value="Roofing">Roofing</option>
                  <option value="Commercial Cleaning">Commercial Cleaning</option>
                  <option value="Dental Clinic">Dental Clinic</option>
                  <option value="Real Estate">Real Estate</option>
                  <option value="Other">Other</option>
                </select>
                {errors.businessType && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.businessType}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Monthly Leads Received *</label>
                <select required name="leads" value={formData.leads} onChange={handleChange} onBlur={handleBlur} className={`w-full px-4 py-3 rounded-xl border ${errors.leads ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-200 dark:border-gray-700 focus:ring-primary-500 focus:border-primary-500'} focus:ring-2 outline-none transition-all bg-white dark:bg-gray-900`}>
                  <option value="">Select Volume...</option>
                  <option value="0-20">0–20</option>
                  <option value="20-50">20–50</option>
                  <option value="50-100">50–100</option>
                  <option value="100+">100+</option>
                </select>
                {errors.leads && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.leads}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Biggest Challenge *</label>
                <select required name="challenge" value={formData.challenge} onChange={handleChange} onBlur={handleBlur} className={`w-full px-4 py-3 rounded-xl border ${errors.challenge ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-200 dark:border-gray-700 focus:ring-primary-500 focus:border-primary-500'} focus:ring-2 outline-none transition-all bg-white dark:bg-gray-900`}>
                  <option value="">Select Primary Challenge...</option>
                  <option value="Missed Calls">Missed Calls</option>
                  <option value="Slow Follow-Up">Slow Follow-Up</option>
                  <option value="Lead Management">Lead Management</option>
                  <option value="Appointment Scheduling">Appointment Scheduling</option>
                  <option value="Customer Support">Customer Support</option>
                  <option value="Other">Other</option>
                </select>
                {errors.challenge && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.challenge}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                  <Calendar size={16} className="text-gray-400 dark:text-gray-500" /> Preferred Date
                </label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} onBlur={handleBlur} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all text-gray-700 dark:text-gray-300" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                  <Clock size={16} className="text-gray-400 dark:text-gray-500" /> Preferred Time
                </label>
                <input type="time" name="time" value={formData.time} onChange={handleChange} onBlur={handleBlur} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all text-gray-700 dark:text-gray-300" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Additional Notes (Optional)</label>
              <textarea rows={4} name="notes" value={formData.notes} onChange={handleChange} onBlur={handleBlur} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all resize-none" placeholder="Anything else we should know?" />
            </div>

            <button type="submit" disabled={!isFormValid()} className={`w-full text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-xl active:scale-[0.98] ${!isFormValid() ? 'bg-gray-400 cursor-not-allowed shadow-none' : 'bg-primary-600 hover:bg-primary-700 hover:shadow-primary-500/25'}`}>
              Book My Free Strategy Call
            </button>
            <p className="text-xs text-center text-gray-500 dark:text-gray-400 dark:text-gray-500 mt-4">
              By submitting this form, you agree to our privacy policy and consent to receive automated communications.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
