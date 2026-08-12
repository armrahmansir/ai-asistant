# JARVIS AI - The Ultimate Local Personal AI Operating System

A production-grade desktop application UI inspired by Iron Man's JARVIS.

## Features

- **Ultra Futuristic Design**: Sci-Fi, Cyberpunk, Glassmorphism, Holographic HUD
- **25 Core Modules**: All interactive dashboard cards with animations
- **Real-time System Monitoring**: CPU, GPU, RAM, Network, Temperature
- **Voice Interface**: Animated voice wave visualization
- **AI Core Visualization**: 3D animated holographic rings and particles
- **Responsive Layout**: Supports 1080p, 1440p, 4K, UltraWide displays

## Tech Stack

- React 19 + TypeScript
- Vite
- TailwindCSS
- Framer Motion
- Three.js / React Three Fiber
- Zustand (State Management)
- TanStack Query
- Electron (Desktop)

## Installation

```bash
cd jarvis-ai
npm install
npm run dev
```

## Build for Production

```bash
npm run build
npm run electron:build
```

## Project Structure

```
jarvis-ai/
├── src/
│   ├── components/
│   │   ├── common/          # Reusable UI components
│   │   ├── core/            # AI Core, Voice Wave
│   │   ├── dashboard/       # Module cards, system status
│   │   └── layout/          # TopBar, Sidebar, QuickActionBar
│   ├── data/                # Module definitions, mock data
│   ├── pages/               # Dashboard page
│   ├── store/               # Zustand state management
│   ├── styles/              # Global CSS with Tailwind
│   ├── utils/               # Utility functions
│   ├── App.tsx              # Main app component
│   └── main.tsx             # Entry point
├── public/                  # Static assets
├── main.js                  # Electron main process
├── preload.js               # Electron preload script
└── package.json
```

## Design Tokens

- Primary Cyan: #00D4FF
- Electric Blue: #0066FF
- Accent Green: #00FF88
- Deep Navy: #0A1128
- Black: #05070A
- Soft White: #E0F4FF

## License

MIT
