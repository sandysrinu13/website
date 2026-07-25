# Raadhya Consultancy Website

**"Align Your Space, Align Your Destiny"**

A premium, futuristic luxury spiritual Consultancy website built with React + Vite.

## Tech Stack
- React 18
- Vite 5
- CSS3 (Glassmorphism, Animations, Responsive)
- No external UI framework — fully custom design

## Features
- ✦ Animated cosmic hero with sacred geometry
- ✦ Floating particle canvas
- ✦ Loading screen with Om symbol
- ✦ Glassmorphism navbar (sticky + scroll-aware)
- ✦ Dark / Light mode toggle
- ✦ About section with animated cards
- ✦ Vastu Shastra services section
- ✦ Numerology services section
- ✦ Why Choose Us with animated counters
- ✦ Testimonials carousel (auto-rotating)
- ✦ Contact section with form + map placeholder
- ✦ Booking popup with 2-step form
- ✦ WhatsApp floating button
- ✦ Scroll-to-top button
- ✦ Premium footer with CTA banner
- ✦ Fully responsive (mobile-first)
- ✦ SEO meta tags

## Setup

### Prerequisites
Install [Node.js](https://nodejs.org/) (v18+)

### Install & Run

```bash
cd raadhya-Consultancy
npm install
npm run dev
```

Open http://localhost:3000

### Build for Production

```bash
npm run build
```

The `dist/` folder is ready to deploy on Vercel, Netlify, or any static host.

## Customization

### Replace Placeholder Data
1. **Phone/WhatsApp**: Search for `XXXXXXXXXX` and replace with your actual number
2. **Email**: Replace `contact@raadhyaConsultancy.com`
3. **Address**: Replace `Your Office Address` text
4. **Google Maps**: Replace the map placeholder in `Contact.jsx` with an actual `<iframe>` embed from Google Maps

### Add Your Logo
Replace the `ॐ` symbol in `Navbar.jsx`, `Footer.jsx`, and `LoadingScreen.jsx` with an `<img>` tag:
```jsx
<img src="/logo.png" alt="Raadhya Consultancy" className="navbar__logo-img" />
```
Place your logo file in the `public/` folder.

### Connect the Contact Form
Replace the `await new Promise(...)` simulation in `Contact.jsx` and `BookingPopup.jsx` with your actual API call (EmailJS, FormSubmit, or custom backend).

## Color Palette
| Token | Value | Use |
|-------|-------|-----|
| Royal Gold | `#D4AF37` | Primary accent |
| Cream | `#FFF8E7` | Text |
| Royal Purple | `#6A0DAD` | Secondary accent |
| Deep Cosmic Blue | `#0A2472` | Backgrounds |
| Pure White | `#FFFFFF` | Highlights |

## License
© 2025 Raadhya Consultancy. All Rights Reserved.
