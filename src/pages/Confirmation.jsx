import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Calendar, Clock, BookOpen, Baby, User, Home, ArrowRight, Printer } from 'lucide-react';

export default function Confirmation() {
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    const lastBooking = localStorage.getItem('last_booking');
    if (!lastBooking) {
      navigate('/booking');
      return;
    }
    setBooking(JSON.parse(lastBooking));
  }, [navigate]);

  if (!booking) return null;

  const dateObj = new Date(booking.visitDateString);
  const formattedDate = dateObj.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 pt-28 pb-20 relative overflow-hidden flex items-center justify-center">
      {/* Dynamic celebratory circles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-60 pointer-events-none"
          style={{
            width: Math.random() * 15 + 10,
            height: Math.random() * 15 + 10,
            backgroundColor: ['#818cf8', '#f9a8d4', '#6ee7b7', '#fcd34d', '#a78bfa', '#67e8f9'][i % 6],
            top: `${Math.random() * 80 + 10}%`,
            left: `${Math.random() * 80 + 10}%`,
          }}
          initial={{ scale: 0, y: 100 }}
          animate={{ scale: 1, y: [0, -30, 0] }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 2,
          }}
        />
      ))}

      <div className="max-w-2xl w-full px-4 relative z-10">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 20 }}
          className="bg-white rounded-3xl shadow-2xl p-6 md:p-10 border border-indigo-100 text-center relative overflow-hidden"
        >
          {/* Top colored accent */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-400 via-teal-500 to-indigo-500" />

          {/* Success Check Circle */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md border-4 border-white"
          >
            <Check size={38} className="text-emerald-500 stroke-[3]" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-extrabold text-gray-800 mb-2 font-poppins"
          >
            Tour Booked Successfully! 🎉
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-gray-500 text-sm max-w-md mx-auto mb-8 font-medium"
          >
            Your preschool tour at <span className="text-indigo-600 font-extrabold">Sunrise Preschool</span> has been successfully booked! We can't wait to show you around.
          </motion.p>

          {/* Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-indigo-50/50 rounded-2xl p-6 border border-indigo-100 text-left space-y-4 mb-8"
          >
            <h3 className="font-extrabold text-gray-800 text-sm tracking-wider uppercase border-b border-indigo-100 pb-2">
              Booking Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-indigo-500 shadow-sm border border-indigo-100/50">
                  <User size={16} />
                </div>
                <div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Parent</div>
                  <div className="font-bold text-gray-700 text-sm">{booking.parentName}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-indigo-500 shadow-sm border border-indigo-100/50">
                  <Baby size={16} />
                </div>
                <div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Child</div>
                  <div className="font-bold text-gray-700 text-sm">
                    {booking.childName} <span className="text-xs text-gray-400">({booking.childAge} yrs)</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-indigo-500 shadow-sm border border-indigo-100/50">
                  <BookOpen size={16} />
                </div>
                <div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Program</div>
                  <div className="font-bold text-gray-700 text-sm">{booking.program}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-indigo-500 shadow-sm border border-indigo-100/50">
                  <Clock size={16} />
                </div>
                <div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Time Slot</div>
                  <div className="font-bold text-gray-700 text-sm">{booking.timeSlot}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:col-span-2">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-indigo-500 shadow-sm border border-indigo-100/50">
                  <Calendar size={16} />
                </div>
                <div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Date</div>
                  <div className="font-bold text-gray-700 text-sm">{formattedDate}</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link to="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold px-6 py-3 rounded-full shadow-lg hover:shadow-xl text-sm transition-all duration-200 cursor-pointer"
              >
                <Home size={16} />
                Back to Home
              </motion.button>
            </Link>

            <button
              onClick={handlePrint}
              className="flex items-center gap-2 bg-white text-gray-700 font-bold px-6 py-3 rounded-full shadow border border-gray-200 hover:border-indigo-300 text-sm transition-all duration-200 cursor-pointer"
            >
              <Printer size={16} className="text-indigo-500" />
              Print Receipt
            </button>

            <Link to="/dashboard">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-indigo-50 text-indigo-700 font-bold px-6 py-3 rounded-full hover:bg-indigo-100 text-sm transition-all duration-200 cursor-pointer"
              >
                View in Dashboard
                <ArrowRight size={16} />
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
