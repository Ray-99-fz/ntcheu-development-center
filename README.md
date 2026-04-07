# Ntcheu Development Centre - Marketing Website

A modern, responsive marketing and application website for Ntcheu Development Centre, a skills training institution in Ntcheu District, Malawi.

## Features

- **Hero Carousel**: Auto-sliding carousel with 3 slides showcasing the institution
- **About Section**: Introduction to the institution with key highlights
- **Programs Section**: Three categories of programs (Vocational, ABMA, ICAM)
- **Fee Structure**: Transparent display of registration and program fees
- **Why Choose Us**: Key benefits and features of the institution
- **Application Form**: Fully functional, validated form with dynamic course selection
- **Contact Section**: Contact information and location details
- **Responsive Design**: Mobile-first design that works on all devices

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS v4
- React Slick (Carousel)
- Axios (Form submission)
- Lucide React (Icons)
- Vite (Build tool)

## Design

- **Primary Color**: Deep Blue (#1E3A8A)
- **Secondary Color**: Emerald Green (#10B981)
- **Accent Color**: Orange (#F59E0B)
- Modern education/SaaS style with clean UI and smooth animations

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Application Form

The application form includes:
- Personal information (name, phone, email, district)
- Education status (MSCE)
- Dynamic program selection (category and course)
- Learning mode preference (Physical/Online)
- Boarding preference
- Additional notes

The form includes:
- Real-time validation
- Error messages
- Dynamic course dropdown based on selected category
- Simulated API submission with success/error feedback

## Components Structure

- `Navbar.tsx` - Sticky navigation with smooth scrolling
- `HeroCarousel.tsx` - Auto-sliding hero section with 3 slides
- `About.tsx` - Institution introduction
- `Programs.tsx` - Program categories display
- `Fees.tsx` - Fee structure information
- `WhyChooseUs.tsx` - Key features and benefits
- `ApplicationForm.tsx` - Complete application form with validation
- `Contact.tsx` - Contact information and location
- `Footer.tsx` - Footer with quick links

## Smooth Scrolling

The website implements smooth scrolling to different sections when clicking navigation links.

## Contact Information

- **Location**: Ntcheu Catholic Parish, Ntcheu District, Malawi
- **Boarding**: 0994362303
- **Online Learning**: 0982844814

---

**Slogan**: Learn. Grow. Make Impact.
