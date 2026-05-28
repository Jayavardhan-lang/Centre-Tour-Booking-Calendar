import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TestimonialCard({ testimonial, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
    >
      {/* Stars */}
      <div className="flex gap-0.5 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 fill-gray-200'}
          />
        ))}
      </div>

      {/* Quote */}
      <p className="text-gray-600 text-sm leading-relaxed mb-5 flex-1 italic">
        "{testimonial.feedback}"
      </p>

      {/* Program badge */}
      <div className="inline-flex self-start bg-indigo-50 text-indigo-600 text-xs font-bold px-3 py-1 rounded-full mb-4">
        {testimonial.program}
      </div>

      {/* Parent Info */}
      <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center text-xl">
          {testimonial.avatar}
        </div>
        <div>
          <div className="font-extrabold text-gray-800 text-sm">{testimonial.parentName}</div>
          <div className="text-gray-500 text-xs">Parent of {testimonial.childName}</div>
        </div>
      </div>
    </motion.div>
  );
}
