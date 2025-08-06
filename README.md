# 🌟 Wisdom Blog

> **Christian Wisdom for Life and Business** - A modern and elegant blog that combines timeless biblical principles with practical applications for the contemporary world.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-15.4.4-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Deploy Status](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel)](https://blog-sabedoria.vercel.app/)

## ✨ Key Features

- 🎨 **Premium Design**: Modern interface with glassmorphism, dark/light mode and neon elements
- 📱 **Fully Responsive**: Perfect experience on desktop, tablet and mobile
- ♿ **Accessibility**: Developed following WCAG best practices
- 🚀 **Optimized Performance**: Advanced SEO, optimized Core Web Vitals
- 📚 **Two Categories**: Wisdom for Life and Wisdom for Business
- 🎯 **Intuitive UX**: Smooth navigation with interactive carousel and fluid animations
- 📧 **Newsletter**: Integrated subscription system
- 🔍 **Advanced SEO**: Optimized meta tags, sitemap and robots.txt

## 🛠️ Tech Stack

### Core
- **Framework**: [Next.js 15.4.4](https://nextjs.org/) with App Router
- **Language**: [TypeScript 5.x](https://www.typescriptlang.org/)
- **Runtime**: [React 19.1.0](https://reactjs.org/)

### Styling & UI
- **CSS Framework**: [Tailwind CSS 4.x](https://tailwindcss.com/)
- **Typography**: [Tailwind Typography](https://tailwindcss.com/docs/typography-plugin)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Design System**: Radix UI primitives

### Content & Performance
- **MDX**: [@next/mdx](https://nextjs.org/docs/app/building-your-application/configuring/mdx)
- **Gray Matter**: For frontmatter parsing
- **Date-fns**: Date manipulation
- **Optimization**: Turbo mode enabled

### Development
- **Linting**: ESLint with Next.js config
- **Type Checking**: TypeScript strict mode
- **Bundle Analysis**: Integrated webpack analyzer

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, pnpm or bun

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/joqbay/blog-sabedoria.git
   cd blog-sabedoria
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

4. **Open your browser**
   
   Visit [http://localhost:3000](http://localhost:3000) to see the result.

### Available Scripts

```bash
# Development with Turbo
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Lint code
npm run lint

# TypeScript type checking
npm run type-check

# Bundle analysis
npm run analyze
```

## 📁 Project Structure

```
blog-sabedoria/
├── public/                    # Static assets
│   ├── images/               # Blog images
│   ├── *.svg                 # Illustrations and icons
│   ├── robots.txt            # SEO robots
│   └── sitemap.xml           # SEO sitemap
├── src/
│   ├── app/                  # Next.js App Router
│   │   ├── blog/            # Blog listing page
│   │   ├── vida/            # Category: Wisdom for Life
│   │   ├── negocios/        # Category: Wisdom for Business
│   │   ├── sobre/           # About page
│   │   ├── contato/         # Contact page
│   │   ├── api/             # API routes
│   │   ├── layout.tsx       # Global layout
│   │   ├── page.tsx         # Home page
│   │   ├── globals.css      # Global styles
│   │   └── not-found.tsx    # 404 page
│   └── components/          # Reusable components
│       ├── Header.tsx       # Header
│       ├── Footer.tsx       # Footer
│       └── BlogCard.tsx     # Post card
├── data/                    # Blog data (posts, etc.)
├── tailwind.config.ts       # Tailwind configuration
├── next.config.ts           # Next.js configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies and scripts
```

## 🎨 Color Palette

The project uses a carefully selected palette to convey wisdom, elegance and modernity:

- **Main**: `#18181B` (Warm dark background)
- **Surface**: `#23232A` (Secondary background)
- **Gold**: `#E3C770` (Wisdom and highlights)
- **Accent**: `#5B9A8B` (Elegant emerald green)
- **Text**: `#F4F4F5` (Main light text)
- **Subtle Text**: `#A1A1AA` (Secondary text)

## 📝 Adding Content

### Post Structure

Posts follow the MDX structure with frontmatter:

```markdown
---
title: "Post Title"
excerpt: "Post summary..."
author: "Author Name"
date: "2025-01-20"
readTime: "5 min"
category: "vida" | "negocios"
image: "/images/post-image.jpg"
featured: true | false
---

# Post content...
```

### Categories

- **Life (Vida)**: Relationships, family, personal growth, spiritual life
- **Business (Negócios)**: Christian ethics, leadership, finance, entrepreneurship

## 🌐 Deploy

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Configure environment variables (if needed)
3. Automatic deploy on every push to main branch

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/joqbay/blog-sabedoria)

### Other Platforms

The project is compatible with any platform that supports Next.js:
- Netlify
- AWS Amplify
- Azure Static Web Apps
- Railway
- Render

## 🔧 Advanced Settings

### Environment Variables

Create a `.env.local` file for local configurations:

```env
# Analytics (optional)
NEXT_PUBLIC_GA_ID=your-google-analytics-id

# Newsletter (if integrated)
NEWSLETTER_API_KEY=your-newsletter-api-key

# Site settings
NEXT_PUBLIC_SITE_URL=https://blog-sabedoria.vercel.app
```

### Theme Customization

Edit `tailwind.config.ts` to customize colors, fonts and spacing:

```typescript
theme: {
  extend: {
    colors: {
      // Your custom colors
    },
    fontFamily: {
      // Your custom fonts
    }
  }
}
```

## 📈 Performance

- **Core Web Vitals**: Optimized for maximum score
- **Images**: Next.js Image component with lazy loading
- **Fonts**: Automatic font optimization
- **Bundle**: Automatic code splitting
- **SEO**: Dynamic meta tags and structured data

## ♿ Accessibility

- Complete keyboard navigation
- Screen reader friendly
- WCAG AA color contrast
- Appropriate ARIA labels
- Visible focus indicators

## 🤝 Contributing

1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Julio (joqbay)**
- GitHub: [@joqbay](https://github.com/joqbay)
- Email: [contact@blog-sabedoria.com](mailto:contact@blog-sabedoria.com)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the incredible framework
- [Tailwind CSS](https://tailwindcss.com/) for the flexible design system
- [Vercel](https://vercel.com/) for the deployment platform
- [Lucide](https://lucide.dev/) for the elegant icons
- [Unsplash](https://unsplash.com/) for the inspiring images

---

<div align="center">

**[⬆ Back to top](#-wisdom-blog)**

Made with ❤️ and ☕ by [Julio](https://github.com/joqbay)

</div>
