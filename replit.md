# Overview

This is a full-stack web application built with React, Express, and PostgreSQL. The project implements a modern dashboard interface with a clean, responsive design using shadcn/ui components and Tailwind CSS. The application follows a monorepo structure with shared type definitions and includes comprehensive UI components for building professional web interfaces.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for build tooling
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming support
- **Forms**: React Hook Form with Zod validation through @hookform/resolvers

## Backend Architecture
- **Runtime**: Node.js with Express.js web framework
- **Language**: TypeScript with ES modules
- **Development**: tsx for TypeScript execution in development
- **Build**: esbuild for production bundling
- **Storage Interface**: Abstract storage layer with in-memory implementation (MemStorage)

## Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM
- **Database Provider**: Neon Database (@neondatabase/serverless)
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Type Safety**: Automatic TypeScript type generation from database schema
- **Validation**: Zod schemas integrated with Drizzle for runtime validation

## Authentication and Authorization
- **Session Management**: PostgreSQL session store using connect-pg-simple
- **User Schema**: Basic user table with username/password fields and UUID primary keys
- **Storage Layer**: Abstracted user management through IStorage interface

## External Dependencies

### Core Framework Dependencies
- React ecosystem: react, react-dom, @vitejs/plugin-react
- Express.js with TypeScript support
- Wouter for client-side routing
- TanStack Query for server state management

### Database and ORM
- Drizzle ORM with PostgreSQL dialect
- Neon Database serverless driver
- connect-pg-simple for session storage

### UI and Styling
- shadcn/ui component system with Radix UI primitives
- Tailwind CSS with PostCSS and Autoprefixer
- Lucide React for icons
- class-variance-authority for component variants
- date-fns for date manipulation

### Development Tools
- Vite with runtime error overlay
- Replit-specific development plugins
- TypeScript with strict configuration
- ESLint and build tooling

### Validation and Forms
- Zod for schema validation
- React Hook Form for form management
- @hookform/resolvers for Zod integration
- drizzle-zod for automatic schema generation