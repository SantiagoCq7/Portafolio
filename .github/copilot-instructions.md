<!-- Portfolio Project Instructions -->

## Project Overview
Professional portfolio website built with Next.js, React, Tailwind CSS, and Node.js/Express backend.

## Tech Stack
- **Frontend:** Next.js 14, React 18, TypeScript, Tailwind CSS, Framer Motion
- **Backend:** Node.js, Express, Nodemailer

## Development Commands
- `npm run dev` - Start Next.js development server (port 3000)
- `npm run server` - Start Express backend server (port 3001)
- `npm run dev:all` - Start both frontend and backend concurrently
- `npm run build` - Build for production
- `npm run lint` - Run ESLint

## Project Structure
- `/src/app` - Next.js App Router pages and layouts
- `/src/components` - React components (Header, Hero, About, Skills, Projects, Experience, Contact, Footer)
- `/server` - Express backend for contact form API
- `/public` - Static assets (images, CV, etc.)

## Customization Guidelines
1. Update personal information in each component file
2. Modify colors in `tailwind.config.js`
3. Add project images to `/public/projects/`
4. Configure SMTP settings in `.env` for contact form

## API Endpoints
- `GET /api/health` - Health check
- `POST /api/contact` - Submit contact form
