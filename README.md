# Dominick Alvarez — Portfolio

Personal portfolio website built with Next.js and deployed on GitHub Pages.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: CSS (custom properties)
- **Deploy**: GitHub Pages (static export)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout + SEO metadata
│   └── page.tsx         # Main page (composes components)
├── components/
│   ├── Navbar.tsx        # Navigation bar
│   ├── MouseGlow.tsx     # Cursor glow effect
│   ├── AnimatedSection.tsx # Scroll animation wrapper
│   ├── Hero.tsx          # Hero section
│   ├── About.tsx         # About + Tech Stack
│   ├── Research.tsx      # Research projects + publication
│   ├── Projects.tsx      # Development projects
│   ├── Experience.tsx    # Work experience timeline
│   ├── Contact.tsx       # Contact links + location
│   └── Footer.tsx        # Footer
└── data/
    └── portfolio.ts      # All content centralized here
```

## Customization

All portfolio content is in `src/data/portfolio.ts`. Edit this file to update your info, projects, experience, and links.

## Deployment

Push to `main` branch and GitHub Actions will automatically build and deploy to GitHub Pages.

## License

MIT License — see [LICENSE](LICENSE) for details.
