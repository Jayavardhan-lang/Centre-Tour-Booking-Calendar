import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Star, Play } from 'lucide-react';
import heroImage from '../assets/hero_illustration.png';

const floatingBadges = [
  { icon: '⭐', text: '4.9 Rating', color: 'bg-yellow-50 border-yellow-200 text-yellow-700', top: '20%', left: '5%' },
  { icon: '👶', text: '1200+ Kids', color: 'bg-pink-50 border-pink-200 text-pink-700', top: '60%', left: '2%' },
  { icon: '🏆', text: 'Award Winning', color: 'bg-indigo-50 border-indigo-200 text-indigo-700', top: '15%', right: '5%' },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 pt-20">
      {/* Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-pink-200/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-100/20 rounded-full blur-3xl" />
      </div>

      {/* Floating Dots */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 rounded-full opacity-40"
          style={{
            background: ['#818cf8', '#f9a8d4', '#6ee7b7', '#fcd34d', '#a78bfa', '#67e8f9'][i],
            top: `${15 + i * 13}%`,
            right: `${5 + (i % 3) * 8}%`,
          }}
          animate={{ y: [0, -12, 0], rotate: [0, 90, 0] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-indigo-200 text-indigo-600 font-bold text-sm px-4 py-2 rounded-full shadow-sm mb-6"
          >
            <Sparkles size={14} className="text-yellow-500" />
            Admissions Open 2025–26
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-gray-800 mb-6"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Where Little{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Minds
            </span>{' '}
            Grow{' '}
            <span className="relative">
              Big
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0,8 Q50,0 100,8" stroke="#a78bfa" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </span>{' '}
            Dreams 🌟
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-600 text-lg md:text-xl leading-relaxed mb-8 max-w-lg"
          >
            Sunrise Preschool offers a nurturing, play-based learning environment where children build confidence, creativity, and a lifelong love for learning.
          </motion.p>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex items-center gap-6 mb-8"
          >
            {[
              { val: '1200+', label: 'Happy Kids' },
              { val: '15+', label: 'Years' },
              { val: '45+', label: 'Teachers' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl font-extrabold text-indigo-600">{s.val}</div>
                <div className="text-xs text-gray-500 font-semibold">{s.label}</div>
              </div>
            ))}
            <div className="flex items-center gap-1 ml-4">
              {[...Array(5)].map((_, i) => <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />)}
              <span className="text-sm font-bold text-gray-700 ml-1">4.9/5</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <Link to="/booking">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-xl text-base transition-all duration-300"
              >
                <Sparkles size={18} />
                Book a Centre Tour
              </motion.button>
            </Link>
            <button
              onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 bg-white text-gray-700 font-bold px-8 py-4 rounded-full shadow border border-gray-200 hover:border-indigo-300 text-base transition-all duration-300"
              >
                <Play size={18} className="text-indigo-500 fill-indigo-500" />
                Explore Programs
              </motion.div>
            </button>
          </motion.div>
        </div>

        {/* Right Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/60">
            <img
              src={heroImage}
              alt="Happy preschool children learning and playing together"
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/10 to-transparent" />
          </div>

          {/* Floating Badges */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-5 -left-6 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2 border border-pink-100"
          >
            <span className="text-2xl">🎉</span>
            <div>
              <div className="font-extrabold text-gray-800 text-sm">Enroll Now!</div>
              <div className="text-xs text-gray-500">Limited Seats Left</div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute -top-5 -right-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2 border border-indigo-100"
          >
            <span className="text-2xl">🏆</span>
            <div>
              <div className="font-extrabold text-gray-800 text-sm">Top Rated</div>
              <div className="text-xs text-gray-500">Preschool 2025</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 fill-white">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
