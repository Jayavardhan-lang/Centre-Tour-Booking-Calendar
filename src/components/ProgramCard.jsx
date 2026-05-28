import { motion } from 'framer-motion';

export default function ProgramCard({ program, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`relative bg-gradient-to-br ${program.color} rounded-3xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden group border border-white/60`}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/20 rounded-full -translate-y-6 translate-x-6 group-hover:scale-150 transition-transform duration-500" />

      {/* Icon */}
      <div className="relative z-10 text-5xl mb-4 filter drop-shadow-sm">{program.icon}</div>

      {/* Age Badge */}
      <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full mb-3 bg-white/70 ${program.textColor}`}>
        {program.ageGroup}
      </span>

      {/* Title */}
      <h3 className="text-xl font-extrabold text-gray-800 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
        {program.title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 text-sm leading-relaxed">{program.description}</p>

      {/* Hover CTA */}
      <div className="mt-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className={`text-sm font-bold ${program.textColor}`}>Learn More</span>
        <span className={`text-sm font-bold ${program.textColor}`}>→</span>
      </div>
    </motion.div>
  );
}
