# Overview

This is a faith-inspired Tetris game called "Tetris With a Twist (Faith Edition)". The game combines classic Tetris mechanics with biblical themes, where falling blocks contain biblical words and matching specific word combinations reveals Bible verses. Players can earn coins, unlock themes, use power-ups, and collect verses in a relaxing, spiritually-themed gaming experience.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The application uses a **React + TypeScript + Vite** frontend architecture with:

- **Component-based structure**: Modern React functional components with hooks
- **State management**: Custom hooks for game logic, game state, and touch controls
- **Styling**: Tailwind CSS with custom theme system for different visual environments (Heaven, Ark, Garden)
- **UI Components**: Radix UI primitives with custom styling for consistent design system
- **Game rendering**: HTML5 Canvas for the game board with custom drawing logic
- **Touch controls**: Custom touch gesture handling for mobile gameplay
- **Audio system**: Web Audio API integration for sound effects and background music

## Backend Architecture

The backend uses an **Express.js + Node.js** server with:

- **Development-focused setup**: Vite integration for hot module replacement during development
- **Minimal API structure**: Basic routing foundation with storage interface pattern
- **In-memory storage**: Simple memory-based data persistence using class-based storage pattern
- **Production build support**: ESBuild bundling for server-side code

## Game Logic Architecture

- **Hook-based game engine**: `useGameLogic` manages core Tetris mechanics
- **Verse matching system**: Biblical word combinations trigger verse reveals with rewards
- **Progressive difficulty**: Dynamic speed increases and level progression
- **Power-up system**: Three distinct power-ups with coin-based purchasing
- **Theme system**: Unlockable visual themes with different backgrounds and ambience
- **Persistence**: Local storage for game state, high scores, and unlocked content

## Data Storage Solutions

- **Client-side persistence**: localStorage for game state, settings, and progress
- **Database schema**: Drizzle ORM with PostgreSQL schema definitions for future scalability
- **In-memory development storage**: Class-based storage implementation for rapid development

## External Dependencies

- **Database**: Neon Database (PostgreSQL) with Drizzle ORM for data persistence
- **UI Framework**: Radix UI primitives for accessible component foundation
- **Styling**: Tailwind CSS for utility-first styling approach
- **3D Graphics**: Three.js ecosystem (@react-three/fiber, @react-three/drei) for potential 3D enhancements
- **State Management**: TanStack React Query for server state management
- **Audio**: Native Web Audio API for sound effects and background music
- **Fonts**: Inter font family via Fontsource
- **Build Tools**: Vite for development and bundling, ESBuild for server bundling
- **GLSL Support**: vite-plugin-glsl for potential shader effects

The architecture prioritizes mobile-first responsive design with touch controls, progressive enhancement, and a clean separation between game logic, UI components, and data persistence layers.