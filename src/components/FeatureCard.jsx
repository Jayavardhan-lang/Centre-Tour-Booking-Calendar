import { motion } from 'framer-motion';

export default function FeatureCard({ feature, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className={`bg-gradient-to-br ${feature.color} rounded-2xl p-6 shadow hover:shadow-lg transition-all duration-300 border border-white/60 group`}
    >
      <div className={`w-14 h-14 ${feature.iconBg} rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
        {feature.icon}
      </div>
      <h3 className="text-lg font-extrabold text-gray-800 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
        {feature.title}
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
    </motion.div>
  );
}
