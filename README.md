# Premium Angular Portfolio

A premium, recruiter-focused portfolio website for an enterprise Angular developer.

## ⚠️ Important: Node.js Version

Angular 18 requires Node.js version 18 or 20 (LTS). Node.js 24 is NOT supported.

### Option 1: Use NVM (Recommended)

```bash
# Install NVM if not already installed
# Windows: https://github.com/coreybutler/nvm-windows
# Mac/Linux: https://github.com/nvm-sh/nvm

# Install and use Node.js 20 LTS
nvm install 20
nvm use 20
```

### Option 2: Download Node.js 20 LTS

Download from: https://nodejs.org/

## Getting Started

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm start
```

Navigate to `http://localhost:4200`

### Build

```bash
# Production build
npm run build
```

## Tech Stack

- Angular 18 (Standalone Components)
- TypeScript (Strict Mode)
- SCSS
- Angular Signals
- Reactive Forms
- Angular Animations

## Project Structure

```
src/app/
├── core/
│   └── services/
│       └── theme.service.ts
├── layout/
│   ├── navbar/
│   └── footer/
├── sections/
│   ├── hero-section/
│   ├── about-section/
│   ├── skills-section/
│   ├── experience-section/
│   ├── projects-section/
│   ├── services-section/
│   ├── trust-section/
│   └── contact-section/
├── app.component.ts
├── app.config.ts
└── app.routes.ts
```

## Features

- ✨ Modern dark theme with glassmorphism
- 🎨 Premium gradients and animations
- 🌓 Dark/Light mode toggle
- 📱 Fully responsive design
- ⚡ Performance optimized
- 🔍 SEO friendly
- ♿ Accessibility support
- 📬 Contact form with validation

## Customization

1. Update personal information in section components
2. Replace placeholder images in projects
3. Update contact details
4. Add your actual resume download link

## License

MIT
