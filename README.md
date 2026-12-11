# Music Academy

A responsive music academy landing page built with Next.js. The interface introduces the academy, highlights featured courses, explains the learning experience, showcases student testimonials, and presents upcoming webinars.

## Features

- Hero section with a call-to-action for exploring courses
- Featured course cards populated from local JSON data
- Sticky learning-benefits section
- Animated testimonial carousel
- Upcoming webinar cards
- Responsive navigation with a courses dropdown
- Dark theme with custom gradients, spotlight effects, and motion

## Tech Stack

- [Next.js 16](https://nextjs.org/) with the App Router
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Motion](https://motion.dev/) for animations
- [Geist](https://vercel.com/font) via `next/font`

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

### Production

Create an optimized production build:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

### Linting

```bash
npm run lint
```

## Project Structure

```text
src/
|-- app/
|   |-- globals.css       # Tailwind setup and global styles
|   |-- layout.tsx        # Root layout, metadata, fonts, and navigation
|   `-- page.tsx          # Landing page composition
|-- components/
|   |-- ui/               # Reusable animated and visual UI components
|   |-- FeaturedCourses.tsx
|   |-- HeroSection.tsx
|   |-- Navbar.tsx
|   |-- TestimonialCards.tsx
|   |-- UpcomingWebinars.tsx
|   `-- Whychooseus.tsx
|-- data/
|   `-- music_courses.json
`-- utils/
    `-- utils.tsx
```

## Course Data

Featured course information is read from [src/data/music_courses.json](src/data/music_courses.json). Each course includes an ID, title, slug, description, price, instructor, featured status, and image path.

## Current Limitations

The project currently provides a landing-page prototype. The navigation and calls-to-action link to `/courses`, `/courses/[slug]`, and `/contact`, but those routes have not been implemented yet.

## License

No license has been specified for this project.
