# Personal Portfolio Site

A clean, modern personal portfolio built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🎨 Clean, minimal design with dark mode support
- 📱 Fully responsive layout
- ⚡ Built with Next.js 14 App Router
- 🎯 TypeScript for type safety
- 🎨 Tailwind CSS for styling
- 🌙 Automatic dark mode detection

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Personal Information
Update the following in `app/page.tsx`:
- Replace "Your Name" with your actual name
- Update email addresses from `hello@example.com`
- Add your social media links (X/Twitter, GitHub)
- Customize the hero section copy

### Projects
Edit the `projects` array in `app/page.tsx` to showcase your work:
- Add real project URLs
- Update descriptions and tags
- Add more projects as needed

### Testimonials
Update the `testimonials` array with real client feedback.

### Styling
- Colors and themes can be customized in `tailwind.config.js`
- Global styles are in `app/globals.css`

## Deployment

The easiest way to deploy is with [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

## Tech Stack

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Deployment:** Vercel (recommended)