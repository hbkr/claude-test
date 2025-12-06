# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AizenSupport website - A marketing/landing page for an AI customer support solution. Built with React, Vite, and Tailwind CSS. The site is in Japanese and features a modern design with animations.

## Development Commands

```bash
npm run dev      # Start dev server on http://localhost:3000 (auto-opens browser)
npm run build    # Build for production
npm run preview  # Preview production build
```

## Architecture

**Tech Stack:**
- React 18 with Vite as build tool
- Tailwind CSS with custom theme (colors, animations)
- Framer Motion for animations
- Lucide React for icons

**Project Structure:**
```
src/
├── components/
│   ├── common/        # Reusable UI components (Button, Section, GradientText)
│   ├── layout/        # Header, Footer
│   ├── Hero/          # Hero section with AnimatedBackground
│   ├── Features/      # Feature cards section
│   ├── Pricing/       # Pricing plans section
│   └── Contact/       # Contact form section
├── constants/         # Static data (company info, features, pricing)
├── utils/            # Animation utilities
└── hooks/            # useScrollAnimation for scroll-triggered animations
```

**Component Architecture:**
- Single-page application with section-based layout
- All sections imported into `App.jsx` in order: Hero → Features → Pricing → Contact
- Reusable card components for Features and Pricing sections
- Common components in `components/common/` for consistency

**Styling System:**
- Custom Tailwind theme with branded color palettes (primary, secondary, accent)
- Custom animations: float, pulse-slow, gradient
- Gradient backgrounds defined in Tailwind config
- Responsive design patterns throughout

**State Management:**
- No global state management (React Context, Redux, etc.)
- Component-level state where needed
- Scroll position managed via custom hook
