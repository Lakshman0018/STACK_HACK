# Frontend Migration Plan: MUI v5 + Tailwind CSS

## Overview
This document outlines the migration strategy from the current React app with custom CSS to a modernized stack using MUI v5 and Tailwind CSS, while preserving all backend integrations and API contracts.

## Current Architecture Analysis

### Project Structure
```
src/
├── App.js                    → Main router (React Router v6)
├── components/
│   ├── Footer.js            → Shared footer component
│   └── ProtectedRoute.js    → Auth guard HOC
├── data/
│   └── eventsData.js        → Static event data
├── pages/
│   ├── Login.js             → User login (/)
│   ├── Signup.js            → User registration
│   ├── Home.js              → Landing page
│   ├── Events.js            → Event listing
│   ├── EventDetail.js       → Individual event view
│   ├── Registration.js      → Event registration form
│   ├── TeamRegistration.js  → Team event registration
│   ├── Admin.js             → Admin dashboard
│   └── AdminLogin.js        → Admin authentication
├── index.css                → Global styles + Tailwind
└── index.js                 → App entry point
```

### Routes (Must Preserve)
- `/` → Login
- `/signup` → Signup
- `/home` → Home
- `/events` → Events listing
- `/events/:eventSlug` → Event detail
- `/registration` → Registration
- `/team-registration` → Team registration
- `/admin` → Admin login (redirect)
- `/admin/login` → Admin login
- `/admin/dashboard` → Admin dashboard (protected)

## Migration Checklist

### Phase 1: Setup & Infrastructure ✅
- [x] Document current structure
- [ ] Install MUI v5 dependencies
- [ ] Configure Tailwind CSS with existing setup
- [ ] Create MUI theme provider
- [ ] Setup consistent color palette
- [ ] Configure typography scales

### Phase 2: Core Components
- [ ] Create `src/theme/` directory for MUI theme
- [ ] Create `src/ui/` directory for shared MUI components
- [ ] Implement component mapping:
  - Custom buttons → MUI Button
  - Custom forms → MUI TextField, Select, etc.
  - Custom cards → MUI Card
  - Custom modals → MUI Dialog
  - Custom tables → MUI DataGrid/Table

### Phase 3: Page-by-Page Migration

#### Authentication Module
**Files:** `Login.js`, `Signup.js`, `AdminLogin.js`
- [ ] Replace custom forms with MUI components
- [ ] Preserve validation logic
- [ ] Keep localStorage/sessionStorage patterns
- [ ] Maintain error message display
- **API Contracts:** No backend calls (local storage auth simulation)

#### Home Module
**Files:** `Home.js`
- [ ] Replace hero section with MUI + Tailwind
- [ ] Convert countdown timer (preserve logic)
- [ ] Update navigation with MUI AppBar
- [ ] Keep scroll animations with Framer Motion
- **API Contracts:** None

#### Events Module
**Files:** `Events.js`, `EventDetail.js`
- [ ] Replace tabs with MUI Tabs
- [ ] Convert event cards to MUI Cards
- [ ] Update filters with MUI components
- [ ] Preserve data from `eventsData.js`
- **API Contracts:** Static data import

#### Registration Module
**Files:** `Registration.js`, `TeamRegistration.js`
- [ ] Replace form fields with MUI components
- [ ] Keep dynamic pricing calculations
- [ ] Preserve multi-event selection logic
- [ ] Maintain form validation rules
- **API Contracts:** Local state management

#### Admin Module
**Files:** `Admin.js`
- [ ] Replace tables with MUI DataGrid
- [ ] Convert stats cards to MUI Cards
- [ ] Update action buttons with MUI
- [ ] Preserve filtering logic
- **API Contracts:** Local state management

### Phase 4: Shared Components
- [ ] Footer → MUI + Tailwind utilities
- [ ] ProtectedRoute → Keep logic, update UI if needed

## Component Mapping Guide

### Current → MUI + Tailwind

```javascript
// Current custom button
<button className="bg-gradient-to-r from-lotus-purple-600...">

// New MUI + Tailwind
<Button variant="contained" className="bg-gradient-to-r from-purple-600...">
```

### Form Controls
- Input fields → MUI TextField
- Dropdowns → MUI Select
- Checkboxes → MUI Checkbox with FormControlLabel
- Radio buttons → MUI RadioGroup
- Date pickers → Keep native or MUI DatePicker

### Layout
- Flexbox layouts → Tailwind flex utilities
- Grid layouts → Tailwind grid or MUI Grid2
- Spacing → Tailwind spacing (p-4, m-2, etc.)
- Responsive → Tailwind breakpoints (sm:, md:, lg:)

## Theme Tokens

### Colors (MUI + Tailwind)
```javascript
// MUI Theme
primary: {
  main: '#7c3aed', // purple-600
  light: '#a78bfa', // purple-400
  dark: '#5b21b6', // purple-800
}
secondary: {
  main: '#f59e0b', // amber-500
  light: '#fbbf24', // amber-400
  dark: '#d97706', // amber-600
}

// Tailwind classes for consistency
// Primary: purple-600, purple-400, purple-800
// Secondary: amber-500, amber-400, amber-600
// Accent: pink-500, pink-400, pink-600
```

## Compatibility Shims

### Re-export Pattern
```javascript
// src/pages/Login.js (new location)
export { default } from '../features/auth/LoginPage';

// Preserves import: import Login from './pages/Login'
```

## Testing Checklist

### Manual Testing (Each Page)
- [ ] Visual parity with original
- [ ] All interactive elements work
- [ ] Forms submit correctly
- [ ] Validation messages display
- [ ] Responsive on mobile/tablet/desktop
- [ ] Keyboard navigation works
- [ ] No console errors

### Specific Flows
- [ ] User signup → login → home
- [ ] Browse events → view detail → register
- [ ] Team registration with multiple members
- [ ] Admin login → dashboard → approve payment
- [ ] Filter/sort in event listing
- [ ] Tab navigation in events

## Build & Deploy

### Commands (Unchanged)
```bash
npm install  # Install new dependencies
npm start    # Development server
npm run build  # Production build
npm test     # Run tests
```

### New Dependencies
```json
{
  "@mui/material": "^5.x",
  "@emotion/react": "^11.x",
  "@emotion/styled": "^11.x",
  "@mui/icons-material": "^5.x",
  "@mui/x-data-grid": "^6.x"  // For admin tables
}
```

Tailwind already configured - just enhance with MUI integration.

## Notes for Reviewers

1. **No backend changes** - All API endpoints, env vars, and data shapes preserved
2. **Progressive migration** - Each module can be reviewed independently
3. **Backward compatibility** - All imports work via re-exports
4. **Same routes** - URL structure unchanged
5. **Auth preserved** - localStorage patterns maintained
6. **Data unchanged** - eventsData.js structure preserved

## Migration Priority

1. **High Priority** (Core UX)
   - Login/Signup pages
   - Home page
   - Events listing

2. **Medium Priority** (Key Features)
   - Registration forms
   - Event details
   - Admin dashboard

3. **Low Priority** (Polish)
   - Animations refinement
   - Additional accessibility
   - Performance optimizations
