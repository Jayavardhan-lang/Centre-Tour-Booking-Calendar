import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Calendar, Heart, Shield, Award, Award as Ribbon } from 'lucide-react';
import Hero from '../components/Hero';
import ProgramCard from '../components/ProgramCard';
import FeatureCard from '../components/FeatureCard';
import TestimonialCard from '../components/TestimonialCard';
import FAQAccordion from '../components/FAQAccordion';
import AnimatedCounter from '../components/AnimatedCounter';
import { programs } from '../data/programs';
import { testimonials } from '../data/testimonials';
import { features, stats, faqs } from '../data/features';

export default function Home() {
  return (
    <div className="relative">
      {/* Hero */}
      <Hero />

      {/* Stats Counter Section (Banner) */}
      <section className="bg-indigo-900 py-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-800 via-indigo-900 to-slate-950 opacity-50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <AnimatedCounter
              key={i}
              value={s.value}
              suffix={s.suffix}
              label={s.label}
              icon={['👶', '👩‍🏫', '🏆', '📚'][i]}
            />
          ))}
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-indigo-600 font-extrabold text-xs tracking-widest uppercase bg-indigo-50 px-4 py-1.5 rounded-full inline-block mb-3">Our Programs</span>
            <h2 className="section-title">Nurturing Learning Pathways</h2>
            <p className="section-subtitle">
              We offer age-appropriate programs tailored to spark curiosity, build foundational skills, and promote cognitive growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {programs.map((program, index) => (
              <ProgramCard key={program.id} program={program} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="about" className="py-20 bg-gradient-to-b from-indigo-50/40 via-white to-pink-50/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-pink-600 font-extrabold text-xs tracking-widest uppercase bg-pink-50 px-4 py-1.5 rounded-full inline-block mb-3">Why Sunrise?</span>
            <h2 className="section-title">Designed for Your Child's Growth</h2>
            <p className="section-subtitle">
              With top-tier health protocols, professional educators, and dynamic learning curricula, we ensure a premium early childhood experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={feature.id} feature={feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Parent Testimonials Section */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-purple-600 font-extrabold text-xs tracking-widest uppercase bg-purple-50 px-4 py-1.5 rounded-full inline-block mb-3">Testimonials</span>
            <h2 className="section-title">Loved by Parents & Kids</h2>
            <p className="section-subtitle">
              Read positive reviews from families who have experienced our modern learning environment first-hand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-20 bg-slate-50/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-teal-600 font-extrabold text-xs tracking-widest uppercase bg-teal-50 px-4 py-1.5 rounded-full inline-block mb-3">Got Questions?</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Find fast answers to common questions about admissions, school hours, and transport facilities.</p>
          </div>

          <FAQAccordion faqs={faqs} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white text-center relative overflow-hidden">
        {/* Background bubbles */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-12 -translate-y-12" />
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full translate-x-16 translate-y-16" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl mb-6">
              🏫
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Schedule a Preschool Visit Today
            </h2>
            <p className="text-indigo-100 text-lg mb-8 max-w-xl">
              Take the first step towards securing your child's seat. Book a friendly guided tour of our modern campus and meet our expert teachers.
            </p>
            <Link to="/booking">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-white text-indigo-600 font-extrabold px-8 py-4 rounded-full shadow-2xl text-base hover:bg-indigo-50 transition-colors cursor-pointer"
              >
                <Calendar size={18} />
                Book Centre Tour Now
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
