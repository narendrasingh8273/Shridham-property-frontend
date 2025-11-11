# Shridham Property - Real Estate Platform

## Overview

Shridham Property is a modern real estate platform for showcasing and managing properties including houses, villas, land plots, and commercial shops. The application provides a visual-rich user experience inspired by leading property platforms like Airbnb and Zillow, with features for browsing properties, reading real estate blogs, and contacting the company.

The platform is built as a full-stack web application with a React frontend using shadcn/ui components and a Node.js/Express backend, designed to run on Replit's infrastructure.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type safety and component-based UI
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing (alternative to React Router)
- TanStack Query (React Query) for server state management and data fetching
- shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- Tailwind CSS for utility-first styling with custom design tokens

**Design System:**
- Custom color system using CSS variables for light/dark mode support
- Typography using Inter/Poppins fonts from Google Fonts CDN
- Responsive grid layouts: 3-column (desktop), 2-column (tablet), 1-column (mobile)
- Elevation system using shadow utilities and hover/active states
- Component variants using class-variance-authority for consistent button and badge styling

**State Management:**
- Client-side localStorage for property and blog data persistence
- React Query for async state and caching
- React hooks for local component state

**Routing Structure:**
- Home page (`/`) - Hero section, featured properties, latest blogs
- Category pages (`/category/:category`) - Filtered property listings
- Property detail (`/property/:id`) - Full property information with image gallery
- Property creation (`/property/add`) - Form to add new properties
- Blog list (`/blog`) - All blog posts
- Blog detail (`/blog/:id`) - Full blog post content
- Blog creation (`/blog/add`) - Form to add new blog posts
- About Us (`/about`) - Company information
- Contact (`/contact`) - Contact form and company details
- 404 page for unmatched routes

### Backend Architecture

**Technology Stack:**
- Express.js server with TypeScript
- Vite middleware integration for development hot reloading
- Session-based architecture prepared (with connect-pg-simple)
- Drizzle ORM configured for PostgreSQL database operations

**Server Structure:**
- Development mode: Vite dev server with HMR via middleware
- Production mode: Pre-built static assets served from dist/public
- API routes prefixed with `/api` (currently minimal implementation)
- Request/response logging middleware for API endpoints

**Storage Layer:**
- In-memory storage implementation (MemStorage class) for development
- Interface-based design (IStorage) allowing easy swap to database persistence
- Currently implements basic user CRUD operations
- Properties and blogs stored in browser localStorage (client-side only)

**Planned Database Schema:**
- Drizzle ORM configured with PostgreSQL dialect
- Users table defined with UUID primary keys
- Schema defined in shared/schema.ts for type sharing between client/server
- Migration support via drizzle-kit

### Data Model

**Property Entity:**
- Core fields: id, title, category (House/Villa/Land/Shops), price, location, description
- Media: image URL and optional image gallery array
- Features object: bedrooms, bathrooms, area, parking, yearBuilt, custom fields
- Featured flag for highlighting premium listings

**Blog Entity:**
- Core fields: id, title, content, excerpt, image, date, author
- Simple content model without rich text editor integration

**Contact Information:**
- Static company details: name, address, phone, email, map embed URL

### External Dependencies

**UI Component Libraries:**
- @radix-ui/* - Accessible UI primitives (accordion, dialog, dropdown, select, etc.)
- embla-carousel-react - Image carousel for property galleries
- cmdk - Command menu component
- lucide-react - Icon library

**Database & ORM:**
- @neondatabase/serverless - Serverless PostgreSQL driver for Neon
- drizzle-orm - TypeScript ORM with schema definition
- drizzle-zod - Zod schema generation from Drizzle schemas
- connect-pg-simple - PostgreSQL session store for Express

**Form Management:**
- react-hook-form - Performant form handling
- @hookform/resolvers - Validation resolver integration
- zod - Schema validation library

**Utilities:**
- date-fns - Date formatting and manipulation
- clsx & tailwind-merge - Conditional className utilities
- class-variance-authority - Component variant management
- nanoid - Unique ID generation

**Development Tools:**
- @replit/vite-plugin-* - Replit-specific Vite plugins for development experience
- TypeScript with strict mode enabled
- ESBuild for production server bundling

**Google Fonts Integration:**
- Fonts loaded via CDN: Architects Daughter, DM Sans, Fira Code, Geist Mono, Poppins, Inter

### Design Patterns

**Component Organization:**
- Presentational components in client/src/components/
- Page components in client/src/pages/
- Shared UI components from shadcn/ui in client/src/components/ui/
- Path aliases configured: @/ for client/src, @shared/ for shared code, @assets/ for assets

**Data Flow:**
- Mock data defined in client/src/data/dummy-data.ts
- Type definitions in client/src/data/types.ts
- localStorage used as temporary persistence layer
- Initial data seeded on first load if localStorage is empty

**Error Handling:**
- Custom error overlay in development via Replit plugin
- Toast notifications for user-facing errors and success messages
- 404 page for invalid routes

**Accessibility:**
- Radix UI primitives provide ARIA attributes and keyboard navigation
- Semantic HTML structure
- Screen reader support via aria-labels and sr-only text