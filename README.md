# Preschool Centre Tour Booking System 🌈

A modern, highly responsive, and premium front-end web application designed for a preschool/daycare business. Parents can easily explore programs, read details, and schedule a personal tour of the preschool online.

---

## 🚀 Live Demo
A placeholder link for deployment:  
👉 **Live Demo:** [Vercel Deployment Link](https://centre-tour-booking-calendar.vercel.app)

---

## ✨ Features

- **Charming & Premium UI:** Crafted with a soft pastel-colored aesthetic, premium rounded cards (`rounded-2xl` and `rounded-3xl`), spacious layouts, and custom typography using Poppins & Nunito.
- **Dynamic Hero Section:** Dynamic title with smooth animations, animated badges, and customized early learning illustrations.
- **Interactive Multi-Step Booking Form:**
  - **Step 1:** Parent details (Email, Phone validation) & Child details (Name, Age validation).
  - **Step 2:** Interactive desktop-friendly and mobile-responsive Calendar scheduling using `react-calendar` (automatically disables past dates).
  - **Step 3:** Interactive program cards with color accent codes & customized inquiries.
- **Celebratory Confirmation Page:** Success icons, clean invoice summary, print receipt feature, and animated confetti using `framer-motion`.
- **Advanced Admin Dashboard:** 
  - Manage and track all bookings in real-time.
  - Interactive table on desktop & card view on mobile.
  - Query search (fuzzy matching parent name, child name, email, phone) & filter by program type.
  - Cancellation verification modal dialog.
- **WhatsApp Float Widget:** Fixed floating chat badge with a dynamic message and hover effects.
- **FAQ Accordion & Animated Counters:** High engagement elements to enhance the user experience.

---

## 🛠️ Tech Stack

- **Core:** React (Vite)
- **Styling:** Tailwind CSS (via official `@tailwindcss/vite` configuration)
- **Routing:** React Router v6 (`react-router-dom`)
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Calendar:** React Calendar

---

## 📂 Folder Structure

```
src/
├── assets/
│   └── hero_illustration.png
├── components/
│   ├── AnimatedCounter.jsx
│   ├── BookingForm.jsx
│   ├── CalendarSection.jsx
│   ├── FAQAccordion.jsx
│   ├── FeatureCard.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── ProgramCard.jsx
│   ├── TestimonialCard.jsx
│   ├── TimeSlotSelector.jsx
│   └── WhatsAppButton.jsx
├── data/
│   ├── features.js
│   ├── programs.js
│   └── testimonials.js
├── pages/
│   ├── Home.jsx
│   ├── Booking.jsx
│   ├── Confirmation.jsx
│   └── Dashboard.jsx
├── App.jsx
├── index.css
└── main.jsx
```

---

## 💻 Installation & Local Run

1. Clone or navigate to the directory:
   ```bash
   cd "Centre Tour Booking Calendar"
   ```

2. Install all required dependencies:
   ```bash
   npm install
   ```

3. Launch the development server:
   ```bash
   npm run dev
   ```

4. Build production bundle (Optional):
   ```bash
   npm run build
   ```

---

## 🔮 Future Improvements

1. **Backend Integration:** Sync with a real Node.js / Express or Firebase database to persist bookings across multiple browsers.
2. **Staff Dashboard & Scheduling:** Allow teachers to adjust maximum capacity for each slot and set custom off-days.
3. **Automated Emails:** Automatically trigger an email notification (via SendGrid / Nodemailer) to confirm tour times.
4. **Theme Toggle:** Soft dark mode tailored for late-night parent planning.
