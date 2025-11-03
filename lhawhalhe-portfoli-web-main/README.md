# Lhawhalhe.dev - Portfolio Website

A modern, responsive portfolio website for a Frontend Developer & UI/UX Designer, built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Responsive Design**: Mobile-first approach, optimized for all devices
- **Dark/Light Theme**: Toggle between themes with preference persistence
- **Modern UI**: Clean, professional design with smooth animations
- **SEO Optimized**: Meta tags, structured data, and semantic HTML
- **Accessible**: WCAG compliant, keyboard navigation, ARIA labels
- **Performance**: Lazy loading, optimized images, fast load times
- **Contact Form**: Client-side validation with Formspree integration ready

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── Navbar.tsx       # Navigation with mobile menu
│   ├── Footer.tsx       # Footer with social links
│   ├── Hero.tsx         # Landing hero section
│   ├── ProjectCard.tsx  # Project showcase card
│   ├── Timeline.tsx     # Experience timeline
│   └── ContactForm.tsx  # Contact form with validation
├── data/
│   └── projects.ts      # Project data
├── pages/
│   ├── Home.tsx         # Landing page
│   ├── About.tsx        # About & experience
│   ├── Work.tsx         # Projects showcase
│   ├── Services.tsx     # Services offered
│   ├── Blog.tsx         # Blog posts (stub)
│   ├── Contact.tsx      # Contact page
│   └── NotFound.tsx     # 404 page
├── App.tsx              # Main app with routing
├── index.css            # Global styles & design system
└── main.tsx             # Entry point
```

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Forms**: React Hook Form with validation
- **Build Tool**: Vite
- **Fonts**: Inter (body), Space Grotesk (headings)

## 📦 Setup & Installation

### Prerequisites

- Node.js 18+ and npm installed
- Git (optional)

### Local Development

1. **Clone or download the project**
   ```bash
   git clone <YOUR_GIT_URL>
   cd lhawhalhe-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:8080`

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization

### Design System

All colors, fonts, and styles are defined in:
- `src/index.css` - CSS variables and design tokens
- `tailwind.config.ts` - Tailwind configuration

### Personal Information

Update the following files:
- `src/components/Hero.tsx` - Hero section content
- `src/components/Timeline.tsx` - Work experience
- `src/data/projects.ts` - Project showcase
- `src/pages/About.tsx` - About page content
- `src/pages/Services.tsx` - Services offered
- `index.html` - SEO meta tags

### Contact Form Integration

The contact form in `src/components/ContactForm.tsx` is ready for integration:

**Option 1: Formspree (Recommended)**
1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form and get your form ID
3. Update line 32 in `ContactForm.tsx`:
   ```typescript
   const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
   ```

**Option 2: Netlify Forms**
1. Add `data-netlify="true"` to the form element
2. Deploy to Netlify - forms work automatically

**Option 3: Custom API**
Replace the fetch call with your own API endpoint.

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Configure:
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy!

See `DEPLOYMENT.md` for detailed instructions.

### Netlify

1. Push code to GitHub
2. New site from Git in [Netlify](https://netlify.com)
3. Configure:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
4. Deploy!

### GitHub Pages

1. Update `vite.config.ts` with base path
2. Run:
   ```bash
   npm run build
   npm run deploy
   ```

## ✅ Performance Checklist

- [x] Lazy loading images
- [x] Optimized fonts (preconnect)
- [x] Minimal bundle size
- [x] Semantic HTML
- [x] SEO meta tags
- [x] Accessible navigation
- [x] Mobile responsive
- [ ] Add favicon and app icons
- [ ] Optimize images (WebP format)
- [ ] Add resume.pdf file
- [ ] Connect contact form
- [ ] Add real project images
- [ ] Set up analytics (optional)

## 📈 Recommended Improvements

1. **Analytics**: Add Google Analytics or Plausible
2. **CMS**: Connect to a headless CMS for blog posts
3. **Animations**: Add Framer Motion for advanced animations
4. **Images**: Use Next.js Image component or add image optimization
5. **Testing**: Add Vitest for unit tests
6. **Blog**: Implement full blog with MDX support
7. **PWA**: Add service worker for offline support

## 🔒 Accessibility

This site follows WCAG 2.1 AA standards:
- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Focus indicators
- Screen reader friendly

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to submit issues or pull requests for improvements!

## 📧 Contact

For questions or feedback:
- Email: hello@lhawhalhe.dev
- Website: https://lhawhalhe.dev
- GitHub: https://github.com/lhawhalhe

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
