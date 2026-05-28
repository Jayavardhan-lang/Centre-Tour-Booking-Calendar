import { motion } from 'framer-motion';
import BookingForm from '../components/BookingForm';
import { Calendar, ShieldCheck, HeartHandshake, Eye } from 'lucide-react';

const coreInfo = [
  { icon: ShieldCheck, title: 'Safe & Hygienic', desc: 'Sanitized premises & active screening.' },
  { icon: HeartHandshake, title: 'Guided Tour', desc: 'Personal interaction with our lead educators.' },
  { icon: Eye, title: 'Live Classrooms', desc: 'Observe active learning and safety features.' },
];

export default function Booking() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 pt-28 pb-20 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-pink-200/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-1 bg-indigo-100 text-indigo-700 font-extrabold text-xs uppercase px-4 py-1.5 rounded-full mb-3 shadow-sm"
          >
            <Calendar size={12} />
            Quick Booking
          </motion.div>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-gray-800 font-poppins"
          >
            Book Your Centre Tour 🏫
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-base md:text-lg mt-3"
          >
            Experience our vibrant early education environment first-hand. Complete this simple, 3-step form to schedule your tour.
          </motion.p>
        </div>

        {/* Benefits Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-10">
          {coreInfo.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={i}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 + i * 0.1 }}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 border border-indigo-100/50 flex items-center gap-3 shadow-sm"
            >
              <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 flex-shrink-0">
                <Icon size={20} />
              </div>
              <div>
                <div className="font-extrabold text-gray-800 text-xs sm:text-sm">{title}</div>
                <div className="text-gray-500 text-[10px] sm:text-xs leading-normal mt-0.5">{desc}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Multi-step Form */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', damping: 25, delay: 0.3 }}
        >
          <BookingForm />
        </motion.div>
      </div>
    </div>
  );
}
