import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

const TIME_SLOTS = [
  { value: '10:00 AM', label: '10:00 AM', period: 'Morning' },
  { value: '11:00 AM', label: '11:00 AM', period: 'Morning' },
  { value: '12:00 PM', label: '12:00 PM', period: 'Noon' },
  { value: '2:00 PM', label: '2:00 PM', period: 'Afternoon' },
  { value: '3:00 PM', label: '3:00 PM', period: 'Afternoon' },
  { value: '4:00 PM', label: '4:00 PM', period: 'Afternoon' },
];

export default function TimeSlotSelector({ selected, onSelect, error }) {
  return (
    <div>
      <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
        <Clock size={16} className="text-indigo-500" />
        Preferred Time Slot <span className="text-red-400">*</span>
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {TIME_SLOTS.map((slot) => (
          <motion.button
            key={slot.value}
            type="button"
            id={`slot-${slot.value.replace(/[: ]/g, '-')}`}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(slot.value)}
            className={`relative flex flex-col items-center justify-center p-3 rounded-xl border-2 font-semibold text-sm transition-all duration-200 cursor-pointer ${
              selected === slot.value
                ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-md'
                : 'border-gray-200 bg-white text-gray-600 hover:border-indigo-300 hover:bg-indigo-50/50'
            }`}
          >
            <span className="text-xs text-gray-400 font-medium mb-0.5">{slot.period}</span>
            <span className="font-bold">{slot.label}</span>
            {selected === slot.value && (
              <motion.div
                layoutId="slot-indicator"
                className="absolute -top-1 -right-1 w-4 h-4 bg-indigo-500 rounded-full flex items-center justify-center"
                initial={false}
              >
                <span className="text-white text-xs leading-none">✓</span>
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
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
