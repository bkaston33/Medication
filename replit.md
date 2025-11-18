# Hope Street Health Center Medication Lookup Tool

## Overview

A safety-critical healthcare web application designed for Hope Street Health Center in South Los Angeles. This tool serves 12,000 low-income patients who need quick, reliable medication information when they arrive with unlabeled pill bottles or expired prescriptions. The application addresses a critical gap caused by lapsed Electronic Health Records and medication database subscriptions, providing essential medication information to prevent potentially fatal medication errors.

**Target Users:**
- Maria Rodriguez (volunteer coordinator)
- Dr. James Chen (physician serving 12,000 patients)
- Low-income patients (earning ~$18,000/year)
- Users with limited English proficiency and digital literacy
- Users potentially under medical stress

**Core Functionality:**
- Real-time medication search by generic or brand name
- Display of critical medication information (usage, dosage, warnings, side effects)
- Mobile-responsive design for phones, tablets, and desktop
- Accessibility-first interface for users with varying abilities

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type safety in a healthcare-critical application
- Vite as the build tool and development server for fast iteration
- React Router (Wouter) for lightweight client-side routing

**UI Component Strategy:**
- shadcn/ui component library with Radix UI primitives for accessibility compliance
- Tailwind CSS with custom healthcare-focused design tokens (defined in `tailwind.config.ts`)
- "New York" style variant from shadcn/ui configuration
- Custom design system documented in `design_guidelines.md` emphasizing:
  - Clarity over aesthetics (safety-critical requirement)
  - Minimum 16px font sizes for readability
  - High contrast color scheme
  - System font stack for universal compatibility

**State Management:**
- TanStack Query (React Query) for server state management
- Local React state for UI interactions
- Custom query client configuration with conservative refetch policies (no automatic refetching to reduce API load)

**Responsive Design Breakpoints:**
- Mobile: 320px-640px (base styling)
- Tablet: 768px (md:)
- Desktop: 1024px+ (lg:)
- Maximum content width: 800px for optimal readability

### Backend Architecture

**Server Framework:**
- Express.js on Node.js with TypeScript
- ESM module system for modern JavaScript features
- Custom middleware for request logging and JSON parsing

**API Design:**
- RESTful endpoint: `GET /api/medications`
- CSV-to-JSON parsing for medication data
- Custom CSV parser handling quoted fields with embedded commas
- No authentication required (public health tool)

**Data Layer:**
- CSV file storage for medication database (`server/medications.csv`)
- In-memory caching via MemStorage class
- Real-time search functionality with case-insensitive partial matching
- Search across both generic names and brand names

**Server Architecture Patterns:**
- Separation of concerns: routes, storage, and server setup
- Vite integration for HMR in development
- Static file serving in production
- Error handling with detailed logging

### Database Strategy

**Current Implementation:**
- File-based CSV storage (no database currently used)
- In-memory user storage via MemStorage class (prepared for future auth)

**Prepared for Future Migration:**
- Drizzle ORM configured for PostgreSQL (`drizzle.config.ts`)
- Database schema defined in `shared/schema.ts` using Zod validation
- Migration system ready (`drizzle-kit push` script)
- Connection to Neon serverless PostgreSQL prepared
- **Note:** Database infrastructure is configured but not actively used for medication data

**Data Model:**
- Medication schema includes: genericName, brandNames, primaryUse, howToTake, warnings, sideEffects
- Zod validation for type safety and runtime validation
- Shared types between client and server (`shared/schema.ts`)

### Design System Architecture

**Typography:**
- System font stack (Arial, Helvetica, sans-serif)
- Hierarchical scale: H1 (32px) → H2 (28px) → H3 (20px) → Body (18px)
- Line height: 1.6 for body text (optimal readability)
- Bold weights for critical information (warnings, medication names)

**Spacing System:**
- Tailwind 4px-based spacing units (4, 6, 8)
- Consistent padding: p-6 mobile, p-8 desktop
- Vertical rhythm: space-y-6 for sections

**Color System:**
- Healthcare-focused palette with blue primary (203° hue, 52% saturation)
- Destructive red for warnings (350° hue, 74% saturation)
- Success green for confirmations (141° hue, 47% saturation)
- High contrast ratios for accessibility compliance
- CSS custom properties for theming

**Accessibility Requirements:**
- WCAG compliance for color contrast
- Minimum 44px touch targets for mobile
- Screen reader support via semantic HTML and ARIA labels
- Focus visible states on all interactive elements
- Keyboard navigation support

## External Dependencies

### Core Framework Dependencies

**React Ecosystem:**
- `react` & `react-dom`: UI framework
- `@tanstack/react-query`: Server state management and data fetching
- `wouter`: Lightweight routing (alternative to React Router)
- `react-hook-form` & `@hookform/resolvers`: Form validation and management

**Build & Development Tools:**
- `vite`: Build tool and dev server
- `@vitejs/plugin-react`: React integration for Vite
- `tsx`: TypeScript execution for development server
- `esbuild`: Fast JavaScript bundler for production builds
- `@replit/vite-plugin-*`: Replit-specific development tools

### UI & Styling Dependencies

**Component Libraries:**
- `@radix-ui/*`: 20+ primitive components for accessibility (accordion, dialog, dropdown, select, etc.)
- `lucide-react`: Icon library for consistent UI symbols
- `class-variance-authority` & `clsx`: Conditional className utilities
- `tailwind-merge`: Tailwind class conflict resolution

**CSS Framework:**
- `tailwindcss`: Utility-first CSS framework
- `autoprefixer`: CSS vendor prefixing
- `postcss`: CSS transformation pipeline

**Additional UI Components:**
- `cmdk`: Command palette component
- `embla-carousel-react`: Carousel/slider functionality
- `react-day-picker`: Calendar/date picker
- `recharts`: Charting library (prepared for future analytics)
- `vaul`: Drawer/sheet component
- `input-otp`: OTP input fields

### Database & Backend Dependencies

**Database Layer:**
- `drizzle-orm`: TypeScript ORM for PostgreSQL
- `drizzle-kit`: Migration and schema management tools
- `@neondatabase/serverless`: Serverless PostgreSQL driver
- `drizzle-zod`: Zod schema integration with Drizzle

**Server Dependencies:**
- `express`: Web application framework
- `connect-pg-simple`: PostgreSQL session store (prepared for future auth)

**Validation & Type Safety:**
- `zod`: Runtime type validation and schema definition
- `date-fns`: Date manipulation and formatting

### Development & Type Dependencies

**TypeScript Tooling:**
- `typescript`: Type checking and compilation
- `@types/*`: Type definitions for Node.js, React, and other libraries

**Source Mapping:**
- `@jridgewell/trace-mapping`: Error stack trace mapping

### Future Integration Points

The architecture is prepared for:
- User authentication (schema and storage classes ready)
- Database migration from CSV to PostgreSQL
- Analytics and reporting (charting dependencies installed)
- Session management (PostgreSQL session store configured)