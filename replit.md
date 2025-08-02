# LucidQuant

## Overview

LucidQuant is a full-stack web application for discovering alternative financial indicators and metrics that reveal investment opportunities before they become mainstream knowledge. The platform focuses on unconventional data points like the VIX Fear Index, Men's Underwear Index, and Baltic Dry Index, providing users with unique market insights through alternative analysis approaches.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client uses a modern React stack built with TypeScript and Vite. Key architectural decisions include:

- **React with TypeScript**: Provides type safety and better development experience
- **Wouter for routing**: Lightweight client-side routing solution instead of React Router
- **Framer Motion**: Handles animations and smooth transitions throughout the UI
- **Tailwind CSS**: Utility-first CSS framework for rapid styling with custom color scheme
- **Shadcn/ui components**: Pre-built accessible UI components with Radix UI primitives
- **TanStack Query**: Manages server state, caching, and API interactions

### Backend Architecture
The server follows an Express.js pattern with TypeScript:

- **Express.js**: Web framework handling HTTP requests and middleware
- **Modular routing**: Separates route definitions from main server logic
- **Memory storage layer**: Abstracted storage interface allowing easy database swapping
- **Development-only Vite integration**: SSR and HMR during development

### Data Storage Solutions
The application is configured for PostgreSQL but currently uses memory storage:

- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect
- **Neon Database**: Serverless PostgreSQL configured for production
- **Memory storage fallback**: In-memory data store for development/testing
- **Database migrations**: Managed through Drizzle Kit

### Component Design Patterns
- **Glass morphism UI**: Semi-transparent overlays with backdrop blur effects
- **Motion-first interactions**: All user interactions include smooth animations
- **Responsive design**: Mobile-first approach with breakpoint-based layouts
- **Modular components**: Reusable UI components with consistent theming

### Authentication and Authorization
Basic user authentication system is scaffolded:

- **User schema**: Username/password authentication model
- **Session management**: Prepared for session-based authentication
- **Route protection**: Infrastructure ready for protected routes

### Development Workflow
- **TypeScript throughout**: Shared types between client and server
- **Vite build system**: Fast development builds and optimized production bundles
- **Path aliases**: Simplified imports with @ shortcuts
- **Environment-based configuration**: Different setups for development and production

The architecture prioritizes developer experience, type safety, and smooth user interactions while maintaining flexibility for future enhancements like real-time data feeds and advanced analytics.

## External Dependencies

### Database and Storage
- **Neon Database**: Serverless PostgreSQL for production data storage
- **Drizzle ORM**: Type-safe database operations and schema management
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Radix UI**: Headless UI primitives for accessible components
- **Lucide React**: Consistent icon library
- **Framer Motion**: Animation library for smooth interactions

### Development Tools
- **Vite**: Build tool and development server
- **ESBuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Type checking and compilation
- **Replit plugins**: Development environment optimizations

### Runtime Libraries
- **React 18**: Frontend framework with concurrent features
- **Wouter**: Minimalist routing library
- **TanStack Query**: Data fetching and state management
- **date-fns**: Date manipulation utilities

### Deployment
- **Vercel**: Hosting platform with automatic deployments
- **Node.js**: Server runtime environment