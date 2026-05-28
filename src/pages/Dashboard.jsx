import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Trash2, Calendar, Clock, BookOpen, User, Phone, Mail, Award, X, Sparkles } from 'lucide-react';

export default function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProgram, setSelectedProgram] = useState('All');
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('sunrise_bookings');
    if (stored) {
      setBookings(JSON.parse(stored).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    }
  }, []);

  const handleDelete = (id) => {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    localStorage.setItem('sunrise_bookings', JSON.stringify(updated));
    setDeleteConfirmId(null);
  };

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.parentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.childName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.phone.includes(searchTerm);
    
    const matchesProgram = selectedProgram === 'All' || b.program === selectedProgram;

    return matchesSearch && matchesProgram;
  });

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-indigo-600 font-extrabold text-xs tracking-widest uppercase bg-indigo-50 px-4 py-1.5 rounded-full inline-block mb-3">
              Admin Portal
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 font-poppins flex items-center gap-2">
              Tour Bookings Dashboard 📊
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Manage and track all parent tour requests in real-time.
            </p>
          </div>

          {/* Booking Summary Stat */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 font-bold text-xl">
              {bookings.length}
            </div>
            <div>
              <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">Total Bookings</div>
              <div className="text-lg font-extrabold text-gray-700">Tour Requests</div>
            </div>
          </div>
        </div>

        {/* Filter / Search Bar */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row items-center gap-4">
          {/* Search Input */}
          <div className="relative w-full md:flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by parent/child name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent text-sm transition-all"
            />
          </div>

          {/* Program Select Filter */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter size={16} className="text-gray-400" />
            <select
              value={selectedProgram}
              onChange={(e) => setSelectedProgram(e.target.value)}
              className="w-full md:w-48 bg-white border border-gray-200 px-3 py-2.5 rounded-xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option value="All">All Programs</option>
              <option value="Playgroup">Playgroup</option>
              <option value="Nursery">Nursery</option>
              <option value="Junior KG">Junior KG</option>
              <option value="Senior KG">Senior KG</option>
              <option value="Daycare">Daycare</option>
            </select>
          </div>
        </div>

        {/* Bookings View */}
        {filteredBookings.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm max-w-xl mx-auto mt-10">
            <div className="text-5xl mb-4">🔎</div>
            <h3 className="text-lg font-bold text-gray-800 mb-1">No bookings found</h3>
            <p className="text-gray-500 text-sm">
              We couldn't find any tour requests matching your search query or selected program.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden lg:block bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-indigo-50/50 border-b border-indigo-100 text-xs font-bold text-indigo-700 uppercase tracking-wider">
                    <th className="px-6 py-4">Parent Details</th>
                    <th className="px-6 py-4">Child Details</th>
                    <th className="px-6 py-4">Program</th>
                    <th className="px-6 py-4">Visit Date & Slot</th>
                    <th className="px-6 py-4">Notes</th>
                    <th className="px-6 py-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredBookings.map((b) => (
                    <tr key={b.id} className="hover:bg-indigo-50/10 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-extrabold text-gray-800 text-sm">{b.parentName}</div>
                        <div className="text-gray-500 text-xs mt-1 flex flex-col gap-0.5">
                          <span className="flex items-center gap-1"><Phone size={10} /> {b.phone}</span>
                          <span className="flex items-center gap-1"><Mail size={10} /> {b.email}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-gray-700 text-sm">{b.childName}</div>
                        <div className="text-gray-400 text-xs mt-0.5">{b.childAge} Years Old</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex bg-indigo-50 text-indigo-700 text-xs font-bold px-2.5 py-1 rounded-full border border-indigo-100">
                          {b.program}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-gray-700 text-xs flex items-center gap-1.5">
                          <Calendar size={12} className="text-indigo-500" />
                          {formatDate(b.visitDateString)}
                        </div>
                        <div className="text-gray-500 text-xs mt-1 flex items-center gap-1.5 font-semibold">
                          <Clock size={12} className="text-indigo-500" />
                          {b.timeSlot}
                        </div>
                      </td>
                      <td className="px-6 py-4 max-w-xs">
                        <p className="text-gray-500 text-xs line-clamp-2 italic">
                          {b.notes ? `"${b.notes}"` : 'No notes left'}
                        </p>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => setDeleteConfirmId(b.id)}
                          className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                          aria-label="Delete tour booking"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile / Tablet Cards View */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:hidden">
              {filteredBookings.map((b) => (
                <div key={b.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative group">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="bg-indigo-50 text-indigo-700 text-[10px] font-extrabold px-2.5 py-1 rounded-full border border-indigo-100 inline-block mb-2">
                        {b.program}
                      </span>
                      <h3 className="font-extrabold text-gray-800 text-base">{b.parentName}</h3>
                    </div>
                    <button
                      onClick={() => setDeleteConfirmId(b.id)}
                      className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                      aria-label="Delete tour booking"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="space-y-2 border-t border-b border-gray-100 py-3 mb-3">
                    <div className="text-xs text-gray-500 flex items-center gap-2">
                      <Phone size={12} className="text-indigo-500" />
                      {b.phone}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center gap-2">
                      <Mail size={12} className="text-indigo-500" />
                      {b.email}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center gap-2">
                      <User size={12} className="text-indigo-500" />
                      Child: {b.childName} ({b.childAge} yrs)
                    </div>
                    <div className="text-xs text-gray-700 font-bold flex items-center gap-2 pt-1">
                      <Calendar size={12} className="text-indigo-500" />
                      {formatDate(b.visitDateString)} @ {b.timeSlot}
                    </div>
                  </div>

                  {b.notes && (
                    <div className="text-[11px] text-gray-400 italic">
                      Notes: "{b.notes}"
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirmId && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 max-w-sm w-full text-center shadow-2xl border border-indigo-50"
            >
              <div className="w-14 h-14 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                ⚠️
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Cancel Tour Booking?</h3>
              <p className="text-gray-500 text-xs mb-6">
                Are you sure you want to permanently cancel this tour booking request? This action cannot be undone.
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setDeleteConfirmId(null)}
                  className="px-5 py-2 rounded-full border border-gray-200 font-bold text-xs text-gray-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deleteConfirmId)}
                  className="px-5 py-2 rounded-full bg-rose-500 text-white font-bold text-xs hover:bg-rose-600 cursor-pointer"
                >
                  Yes, Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
