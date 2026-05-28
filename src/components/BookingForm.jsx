import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { User, Baby, BookOpen, FileText, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import CalendarSection from './CalendarSection';
import TimeSlotSelector from './TimeSlotSelector';
import { programs } from '../data/programs';

const steps = [
  { id: 1, title: 'Personal Info', icon: User },
  { id: 2, title: 'Schedule', icon: Baby },
  { id: 3, title: 'Details', icon: BookOpen },
];

export default function BookingForm() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    parentName: '',
    phone: '',
    email: '',
    childName: '',
    childAge: '',
    program: '',
    visitDate: null,
    timeSlot: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});

  const validateStep = (step) => {
    let stepErrors = {};
    if (step === 1) {
      if (!formData.parentName.trim()) stepErrors.parentName = 'Parent name is required';
      if (!formData.phone.trim()) {
        stepErrors.phone = 'Phone number is required';
      } else if (!/^\+?[0-9\s-]{8,15}$/.test(formData.phone.trim())) {
        stepErrors.phone = 'Please enter a valid phone number';
      }
      if (!formData.email.trim()) {
        stepErrors.email = 'Email address is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
        stepErrors.email = 'Please enter a valid email address';
      }
      if (!formData.childName.trim()) stepErrors.childName = 'Child name is required';
      if (!formData.childAge.trim()) {
        stepErrors.childAge = 'Child age is required';
      } else {
        const age = parseFloat(formData.childAge);
        if (isNaN(age) || age <= 0 || age > 10) {
          stepErrors.childAge = 'Please enter a valid age (e.g. 0.5 to 10)';
        }
      }
    } else if (step === 2) {
      if (!formData.visitDate) stepErrors.visitDate = 'Please select a visit date';
      if (!formData.timeSlot) stepErrors.timeSlot = 'Please select a time slot';
    } else if (step === 3) {
      if (!formData.program) stepErrors.program = 'Please select a preferred program';
    }

    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length));
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleDateChange = (date) => {
    setFormData((prev) => ({ ...prev, visitDate: date }));
    if (errors.visitDate) {
      setErrors((prev) => ({ ...prev, visitDate: '' }));
    }
  };

  const handleTimeSlotSelect = (slot) => {
    setFormData((prev) => ({ ...prev, timeSlot: slot }));
    if (errors.timeSlot) {
      setErrors((prev) => ({ ...prev, timeSlot: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep(currentStep)) return;

    // Save to localStorage
    const existingBookings = JSON.parse(localStorage.getItem('sunrise_bookings') || '[]');
    const newBooking = {
      id: Date.now().toString(),
      ...formData,
      visitDateString: formData.visitDate.toISOString(),
      createdAt: new Date().toISOString(),
    };
    
    localStorage.setItem('sunrise_bookings', JSON.stringify([...existingBookings, newBooking]));
    localStorage.setItem('last_booking', JSON.stringify(newBooking));

    // Redirect to confirmation page
    navigate('/confirmation');
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-10 max-w-3xl mx-auto">
      {/* Progress Stepper */}
      <div className="flex items-center justify-between mb-10 relative">
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-100 -translate-y-1/2 z-0" />
        <div 
          className="absolute top-1/2 left-0 h-1 bg-indigo-500 -translate-y-1/2 z-0 transition-all duration-300"
          style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
        />
        {steps.map((step) => {
          const StepIcon = step.icon;
          const isActive = currentStep >= step.id;
          const isCurrent = currentStep === step.id;

          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center">
              <motion.div
                animate={{
                  scale: isCurrent ? 1.15 : 1,
                  backgroundColor: isActive ? '#6366f1' : '#ffffff',
                  color: isActive ? '#ffffff' : '#9ca3af',
                  borderColor: isActive ? '#6366f1' : '#e5e7eb',
                }}
                transition={{ duration: 0.3 }}
                className="w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold text-sm shadow-sm"
              >
                {isActive && currentStep > step.id ? (
                  <CheckCircle2 size={18} className="text-white" />
                ) : (
                  <StepIcon size={18} />
                )}
              </motion.div>
              <span className={`text-xs font-bold mt-2 ${isActive ? 'text-indigo-600 font-extrabold' : 'text-gray-400 font-medium'}`}>
                {step.title}
              </span>
            </div>
          );
        })}
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>Parent / Guardian Information</h3>
                <p className="text-xs text-gray-400">Please provide your contact details for tour scheduling and updates.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="parentName" className="block text-xs font-extrabold text-gray-500 uppercase tracking-wider mb-2">Parent Name *</label>
                  <input
                    type="text"
                    id="parentName"
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleInputChange}
                    placeholder="Enter parent full name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent text-sm transition-all"
                  />
                  {errors.parentName && <p className="text-red-500 text-xs mt-1 font-medium">{errors.parentName}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-extrabold text-gray-500 uppercase tracking-wider mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. +91 9876543210"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent text-sm transition-all"
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1 font-medium">{errors.phone}</p>}
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="email" className="block text-xs font-extrabold text-gray-500 uppercase tracking-wider mb-2">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="parent@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent text-sm transition-all"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email}</p>}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>Child Information</h3>
                <p className="text-xs text-gray-400 font-medium">This helps us match the perfect program and classroom for your child.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="childName" className="block text-xs font-extrabold text-gray-500 uppercase tracking-wider mb-2">Child Name *</label>
                  <input
                    type="text"
                    id="childName"
                    name="childName"
                    value={formData.childName}
                    onChange={handleInputChange}
                    placeholder="Enter child's full name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent text-sm transition-all"
                  />
                  {errors.childName && <p className="text-red-500 text-xs mt-1 font-medium">{errors.childName}</p>}
                </div>

                <div>
                  <label htmlFor="childAge" className="block text-xs font-extrabold text-gray-500 uppercase tracking-wider mb-2">Child Age (Years) *</label>
                  <input
                    type="number"
                    step="0.1"
                    id="childAge"
                    name="childAge"
                    value={formData.childAge}
                    onChange={handleInputChange}
                    placeholder="e.g. 3.5"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent text-sm transition-all"
                  />
                  {errors.childAge && <p className="text-red-500 text-xs mt-1 font-medium">{errors.childAge}</p>}
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>Select Date & Time</h3>
                <p className="text-xs text-gray-400">Choose a convenient date and time for your personal preschool tour.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <CalendarSection
                  selectedDate={formData.visitDate}
                  onSelectDate={handleDateChange}
                  error={errors.visitDate}
                />
                <TimeSlotSelector
                  selected={formData.timeSlot}
                  onSelect={handleTimeSlotSelect}
                  error={errors.timeSlot}
                />
              </div>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>Program & Additional Notes</h3>
                <p className="text-xs text-gray-400">Specify your program interest and add any custom requests.</p>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-gray-500 uppercase tracking-wider mb-3">Preferred Program *</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {programs.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      id={`prog-btn-${p.title.replace(/\s+/g, '-')}`}
                      onClick={() => setFormData((prev) => ({ ...prev, program: p.title }))}
                      className={`p-3 rounded-xl border-2 text-left transition-all duration-200 ${
                        formData.program === p.title
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-md'
                          : 'border-gray-200 bg-white hover:border-indigo-300'
                      }`}
                    >
                      <span className="text-2xl block mb-1">{p.icon}</span>
                      <span className="font-extrabold text-sm block">{p.title}</span>
                      <span className="text-[10px] text-gray-400 block mt-0.5">{p.ageGroup}</span>
                    </button>
                  ))}
                </div>
                {errors.program && <p className="text-red-500 text-xs mt-2 font-medium">{errors.program}</p>}
              </div>

              <div>
                <label htmlFor="notes" className="block text-xs font-extrabold text-gray-500 uppercase tracking-wider mb-2">Additional Notes / Inquiry</label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Share details like your child's special needs, language preferences, or any specific questions you have."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent text-sm transition-all"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Buttons */}
        <div className="flex justify-between items-center pt-6 border-t border-gray-100">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handlePrev}
              className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 font-bold text-sm px-5 py-2.5 rounded-full border border-gray-200 hover:border-indigo-200 hover:bg-indigo-50/20 transition-all cursor-pointer"
            >
              <ArrowLeft size={16} />
              Previous
            </button>
          ) : (
            <div />
          )}

          {currentStep < steps.length ? (
            <button
              type="button"
              id="next-step-btn"
              onClick={handleNext}
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold text-sm px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              Continue
              <ArrowRight size={16} />
            </button>
          ) : (
            <button
              type="submit"
              id="submit-booking-btn"
              className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-sm px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:scale-102 transition-all cursor-pointer"
            >
              Confirm Booking
              <CheckCircle2 size={16} />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
