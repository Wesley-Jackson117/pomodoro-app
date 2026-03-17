# Pomodoro Timer App

A production-quality Pomodoro timer web app built with React and Vite, featuring a beautiful forest-inspired theme with glassmorphism effects.

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist` folder, ready to deploy on Vercel.

## Features

- ⏱️ Customizable work and break time intervals
- 🎨 Modern forest-inspired theme with glassmorphism effects
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎯 Clean, centered timer display with smooth transitions
- 🔔 Modal notifications when sessions end
- ♻️ Automatic transitions between work and break sessions
- ⌨️ Simple, intuitive controls (Start/Pause/Reset)

## Tech Stack

- **React 18** - UI framework with hooks
- **Vite** - Fast build tool and dev server
- **CSS3** - Custom styling with glassmorphism and animations
- **No external UI libraries** - Pure React and CSS

## Color Palette

- Primary Forest Green: `#2d9b6f`
- Light Green: `#a8d5ba`
- Dark Forest: `#1a3a2d`
- Accent Green: `#d4f1d4`

## Component Structure

- **App.jsx** - Main component with timer logic and state management
- **App.css** - All styling, animations, and responsive layouts
- **index.css** - Global styles and background gradient

## Deployment

Ready to deploy on Vercel with zero configuration. Just connect your repository and it will automatically detect the Vite project.

```bash
vercel
```

## Browser Support

Works on all modern browsers that support ES6 and CSS backdrop filters (Chrome 76+, Firefox 103+, Safari 15+, Edge 79+).
