import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';

const Facebook = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const Instagram = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const Twitter = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);

const Youtube = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.95 1.96C5.12 19.5 12 19.5 12 19.5s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"/>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
  </svg>
);

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Programs', to: '/#programs' },
  { label: 'About Us', to: '/#about' },
  { label: 'Book a Tour', to: '/booking' },
  { label: 'Admin Dashboard', to: '/dashboard' },
];

const socialLinks = [
  { icon: Facebook, href: '#', color: 'hover:text-blue-500' },
  { icon: Instagram, href: '#', color: 'hover:text-pink-500' },
  { icon: Twitter, href: '#', color: 'hover:text-sky-400' },
  { icon: Youtube, href: '#', color: 'hover:text-red-500' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-xl flex items-center justify-center shadow-md">
              <span className="text-xl">🌈</span>
            </div>
            <div>
              <div className="text-white font-extrabold text-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>Sunrise</div>
              <div className="text-indigo-400 text-xs font-semibold -mt-1">Preschool</div>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-5">
            Where little minds discover their potential in a safe, nurturing, and joyful learning environment.
          </p>
          {/* Social Links */}
          <div className="flex gap-3">
            {socialLinks.map(({ icon: Icon, href, color }, i) => (
              <a
                key={i}
                href={href}
                className={`w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 ${color} hover:bg-gray-700 transition-all duration-200`}
                aria-label={`Social link ${i + 1}`}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold text-base mb-5" style={{ fontFamily: 'Poppins, sans-serif' }}>Quick Links</h4>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="text-gray-400 hover:text-indigo-400 text-sm font-medium transition-colors duration-200 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Programs */}
        <div>
          <h4 className="text-white font-bold text-base mb-5" style={{ fontFamily: 'Poppins, sans-serif' }}>Programs</h4>
          <ul className="space-y-3">
            {['Playgroup', 'Nursery', 'Junior KG', 'Senior KG', 'Daycare'].map((prog) => (
              <li key={prog}>
                <span className="text-gray-400 hover:text-indigo-400 text-sm font-medium transition-colors duration-200 cursor-pointer flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  {prog}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold text-base mb-5" style={{ fontFamily: 'Poppins, sans-serif' }}>Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="text-indigo-400 mt-0.5 flex-shrink-0" />
              <span className="text-gray-400 text-sm">123 Sunshine Lane, Banjara Hills, Hyderabad — 500034</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-indigo-400 flex-shrink-0" />
              <a href="tel:+919876543210" className="text-gray-400 hover:text-indigo-400 text-sm transition-colors">
                +91 98765 43210
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-indigo-400 flex-shrink-0" />
              <a href="mailto:admissions@sunrisepreschool.com" className="text-gray-400 hover:text-indigo-400 text-sm transition-colors break-all">
                admissions@sunrisepreschool.com
              </a>
            </li>
          </ul>

          {/* Office Hours */}
          <div className="mt-5 p-3 bg-gray-800 rounded-xl">
            <div className="text-xs font-bold text-white mb-1">Office Hours</div>
            <div className="text-xs text-gray-400">Mon – Sat: 8:00 AM – 5:00 PM</div>
            <div className="text-xs text-gray-400">Sunday: Closed</div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">
            © {currentYear} Sunrise Preschool. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs flex items-center gap-1">
            Made with <Heart size={12} className="text-red-400 fill-red-400" /> for little learners everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
