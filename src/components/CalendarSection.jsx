import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { Calendar as CalendarIcon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CalendarSection({ selectedDate, onSelectDate, error }) {
  // Disable past dates
  const tileDisabled = ({ date, view }) => {
    if (view === 'month') {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return date < today;
    }
    return false;
  };

  return (
    <div>
      <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
        <CalendarIcon size={16} className="text-indigo-500" />
        Select Visit Date <span className="text-red-400">*</span>
      </label>

      <div className="overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200">
        <Calendar
          onChange={onSelectDate}
          value={selectedDate}
          tileDisabled={tileDisabled}
          minDetail="month"
          next2Label={null}
          prev2Label={null}
        />
      </div>

      {selectedDate && (
        <p className="text-xs text-indigo-600 font-semibold mt-3 flex items-center gap-1.5">
          <span>📅</span> Selected Date: {selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      )}

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-red-500 text-xs mt-2 font-medium"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
