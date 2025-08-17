# Nirman - AI Powered Web Agency

A modern, minimalistic website built with Next.js showcasing Nirman's AI-powered web development services. Founded by IIT graduates and Microsoft employees, Nirman delivers blazing-fast websites at unbeatable prices.

## 🚀 Features

- **Next.js 14** with App Router for optimal performance
- **TypeScript** for type safety and better development experience
- **Tailwind CSS** for rapid UI development and responsive design
- **Framer Motion** for smooth animations and interactions
- **Static Site Generation** for blazing-fast loading times
- **SEO Optimized** with proper meta tags and sitemap generation
- **Responsive Design** that works perfectly on all devices
- **Modern UI/UX** with Gen Z-focused design elements

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom gradient utilities
- **Animations**: Framer Motion for smooth transitions and scroll effects
- **Design System**: Modern glassmorphism with backdrop filters
- **CSS Features**: Custom gradient animations, floating effects, glass morphism
- **SEO**: next-seo, next-sitemap
- **Fonts**: Inter, Space Grotesk (Google Fonts)
- **Icons**: Heroicons (SVG)
- **PostCSS**: autoprefixer for browser compatibility
- **Deployment**: Vercel/Netlify ready

## 📁 Project Structure

```
nirman/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── contact/           # Contact page  
│   ├── projects/          # Projects page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   └── ProjectCard.tsx
├── public/               # Static assets
├── .github/              # GitHub configuration
└── Configuration files
```

## 🎨 Modern Design Features

### Visual Design System
- **Color Palette**: Rich gradient backgrounds with modern blue-to-purple spectrum
- **Typography**: Inter for body text, Space Grotesk for bold headings with enhanced font weights
- **Glass Morphism**: Frosted glass effects with backdrop blur and transparency
- **Gradient Animations**: Smooth, continuously moving background gradients
- **Floating Elements**: Subtle hover animations and floating effects throughout

### Contemporary Aesthetics (Inspired by Modern SaaS Designs)
- **Bold Typography**: Large, impactful headlines with modern font weights
- **Gradient Backgrounds**: Multi-layered animated gradients for depth and movement
- **Glass Cards**: Translucent containers with backdrop blur effects
- **Modern Buttons**: Gradient-filled CTAs with smooth hover transitions
- **Minimalist Icons**: Clean, geometric icon design with consistent styling
- **Sophisticated Layout**: Spacious, breathing room with strategic white space

### Interactive Elements
- **Smooth Animations**: Framer Motion powered scroll-triggered animations
- **Hover Effects**: Subtle transforms and color transitions on interactive elements
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Performance**: Optimized animations with GPU acceleration

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Export static site**:
   ```bash
   npm run export
   ```

## 📄 Pages

- **Home** (`/`) - Hero section with USP, features, stats, and CTA
- **About** (`/about`) - Company mission, values, and team information
- **Projects** (`/projects`) - Portfolio showcasing recent work and process
- **Contact** (`/contact`) - Contact form with project details and FAQs

## 🎯 Key Features

### Performance Optimized
- Static site generation for fast loading
- Optimized images with Next.js Image component
- Minimal JavaScript bundle size

### SEO Ready
- Dynamic meta tags for each page
- Open Graph tags for social sharing
- Automatic sitemap generation
- Semantic HTML structure

### Modern Development
- TypeScript for type safety
- ESLint for code quality
- Tailwind CSS for consistent styling
- Component-based architecture

## 🌐 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Deploy automatically on every push

### Netlify
1. Connect repository to Netlify
2. Set build command to `npm run build && npm run export`
3. Set publish directory to `dist`

## 📊 Performance

- **Lighthouse Score**: 95+ across all metrics
- **Core Web Vitals**: Optimized for LCP, FID, and CLS
- **Mobile Performance**: Fully responsive and touch-optimized

## 🔧 Customization

### Colors
Update the accent color in `tailwind.config.ts`:
```typescript
colors: {
  accent: {
    // Update color values here
  }
}
```

### Content
- Update company information in the respective page components
- Replace placeholder images in the `public` folder
- Modify contact form submission logic in `app/contact/page.tsx`

## 📝 Content Guidelines

### Images
- Hero images: 1920x1080px minimum
- Project images: 800x600px recommended
- Team photos: 400x400px square format
- All images should be optimized for web (WebP preferred)

### SEO
- Update meta descriptions in each page's metadata
- Customize Open Graph images for social sharing
- Ensure all images have proper alt text

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Next.js Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Framer Motion** for smooth animations
- **Vercel** for excellent deployment platform

---

**Nirman** - Websites, Reimagined. Powered by AI, built at record speed.
