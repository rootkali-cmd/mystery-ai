# Dark Mysterious Question Generator

## Overview

A dark, cinematic Arabic web application that generates mysterious and thought-provoking questions using AI. The application features a horror-themed interface with atmospheric effects, RTL Arabic support, and an immersive user experience designed to evoke mystery and contemplation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**Routing**: Wouter for lightweight client-side routing with the following pages:
- Home: Main question generation interface
- About AI: Information about the AI generation process
- Scariest Questions: Gallery of the most viewed/scary questions
- Contact: User contact form
- 404: Custom not-found page

**UI Component System**: shadcn/ui (New York style) with Radix UI primitives
- Extensive component library including forms, dialogs, navigation, and data display components
- Customized with dark horror theme color palette
- RTL (right-to-left) support for Arabic language

**State Management**: 
- TanStack Query (React Query) for server state management
- React hooks for local component state

**Styling**:
- Tailwind CSS with custom dark theme configuration
- CSS custom properties for dynamic theming
- Framer Motion for animations and transitions
- Custom fog/particle background effects for atmospheric experience

**Design System**:
- Dark-only theme with horror/mystery aesthetic
- Color palette: Pure black backgrounds (#000000), dark crimson red accents (#8B0000), cold steel blue (#1e3a5f)
- Typography: Cairo/Tajawal Arabic fonts from Google Fonts
- Cinematic, slow animations throughout

### Backend Architecture

**Runtime**: Node.js with Express.js framework

**API Structure**:
- RESTful API endpoints
- `/api/questions/generate` - POST endpoint for AI question generation
- `/api/contact` - POST endpoint for contact form submissions
- Question and contact message storage endpoints

**AI Integration**: OpenAI GPT-5 integration for question generation
- System prompts configured for Arabic mysterious questions starting with "ماذا لو"
- Fallback to pre-defined questions array if OpenAI unavailable
- Questions designed to be philosophical, scary, or thought-provoking

**Data Storage**: 
- In-memory storage implementation (`MemStorage` class) as default
- Drizzle ORM configured for PostgreSQL (via Neon serverless)
- Database schema includes users, questions, and contact messages tables

**Build System**:
- ESBuild for server bundling with selective dependency bundling
- Vite for client bundling
- Development mode with HMR (Hot Module Replacement)

### Data Storage Solutions

**Database ORM**: Drizzle ORM with PostgreSQL dialect

**Schema Design**:
- `users` table: id, username, password (for potential future authentication)
- `questions` table: id, text, category, views count, isScary flag
- `contact_messages` table: id, name, email, message

**Schema Validation**: Zod schemas with drizzle-zod integration for runtime validation

**Connection**: Configured for Neon serverless PostgreSQL via `@neondatabase/serverless`

**Storage Interface**: Abstract `IStorage` interface allowing swap between in-memory and database implementations

### Authentication and Authorization

**Current State**: Authentication infrastructure present but not actively used
- User schema and storage methods defined
- Passport.js and related dependencies installed but not implemented in routes
- Session management dependencies (express-session, connect-pg-simple) available

**Design**: Prepared for future username/password authentication with session-based auth

### External Dependencies

**AI Services**:
- OpenAI API (GPT-5 model) for question generation
- Configured with fallback mechanism when API unavailable

**Database**:
- Neon Serverless PostgreSQL for production data storage
- PostgreSQL connection via DATABASE_URL environment variable

**UI Libraries**:
- Radix UI primitives (@radix-ui/*) for accessible component foundations
- Framer Motion for animation effects
- Embla Carousel for potential carousel features
- Lucide React for icons

**Development Tools**:
- Vite plugins for Replit integration (cartographer, dev-banner, runtime-error-modal)
- TypeScript for type safety
- ESBuild for fast server builds

**Form Handling**:
- React Hook Form with Zod resolver for form validation
- Type-safe form schemas matching database schemas

**Fonts**:
- Google Fonts (Cairo family) for Arabic typography
- Preconnected in HTML for performance