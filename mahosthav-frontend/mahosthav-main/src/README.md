# Frontend Source Structure

## Directory Overview

```
src/
├── components/        # Reusable components
│   ├── Footer.js     # App footer (MUI + Tailwind)
│   └── ProtectedRoute.js  # Auth guard HOC
├── data/             # Static data files
│   └── eventsData.js # Event information
├── pages/            # Page components (routes)
│   ├── Login.js      # User login (MUI refactored)
│   ├── Signup.js     # User registration (MUI refactored)
│   ├── Home.js       # Landing page
│   ├── Events.js     # Event listing
│   ├── EventDetail.js # Event details
│   ├── Registration.js # Event registration
│   ├── TeamRegistration.js # Team registration
│   ├── Admin.js      # Admin dashboard
│   └── AdminLogin.js # Admin authentication
├── theme/            # MUI theme configuration
│   └── muiTheme.js   # Custom MUI v5 theme
├── ui/               # UI component exports
│   └── index.js      # Centralized MUI exports
├── App.js            # Main app with routes
├── index.js          # React DOM render
└── index.css         # Global styles + Tailwind

```

## Conventions

### Component Naming
- **Pages**: PascalCase, descriptive (e.g., `Login.js`, `EventDetail.js`)
- **Components**: PascalCase, reusable (e.g., `Footer.js`, `ProtectedRoute.js`)
- **Utils**: camelCase (e.g., `formatDate.js`, `validateForm.js`)

### Import Order
```javascript
// 1. React and core libraries
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

// 2. MUI components
import { Box, Button, TextField } from '@mui/material';

// 3. Third-party libraries
import { motion } from 'framer-motion';
import { User, Lock } from 'lucide-react';

// 4. Local components/utils
import Footer from '../components/Footer';
import { validateEmail } from '../utils/validators';

// 5. Static assets/data
import eventsData from '../data/eventsData';
```

### Styling Approach

#### 1. MUI Components (Structure)
Use MUI components for core UI elements:
- `Button`, `TextField`, `Card`, `Dialog`
- `AppBar`, `Drawer`, `Tabs`
- `Alert`, `Snackbar`

#### 2. Tailwind Classes (Layout & Spacing)
Use Tailwind for:
- Flexbox/Grid layouts: `flex`, `grid`
- Spacing: `p-4`, `m-2`, `gap-4`
- Responsive: `sm:`, `md:`, `lg:`
- Utilities: `overflow-hidden`, `relative`

#### 3. sx Prop (MUI Customization)
Use sx prop for MUI-specific styling:
```javascript
sx={{
  background: 'linear-gradient(...)',
  '&:hover': { transform: 'scale(1.05)' }
}}
```

### State Management
- **Local State**: useState for component-specific state
- **Navigation State**: useLocation/useNavigate for routing
- **Auth State**: localStorage for authentication persistence
- **Form State**: Controlled components with onChange handlers

### API Calls Pattern
```javascript
const [loading, setLoading] = useState(false);
const [error, setError] = useState('');

const handleSubmit = async (data) => {
  setLoading(true);
  setError('');
  
  try {
    const res = await fetch('http://localhost:5000/api/endpoint', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    
    const result = await res.json();
    
    if (res.ok) {
      // Handle success
    } else {
      setError(result.error || 'Something went wrong');
    }
  } catch (err) {
    setError('Server not reachable');
  } finally {
    setLoading(false);
  }
};
```

### File Structure Rules

1. **No Backend Modifications**: All backend APIs remain unchanged
2. **Preserve Routes**: Keep all existing route paths
3. **Data Contracts**: Maintain same request/response shapes
4. **Environment Variables**: Use same env variable names
5. **Compatibility**: Export components with same names

### Component Templates

#### Page Component Template
```javascript
import React, { useState } from 'react';
import { Box, Container, Paper } from '@mui/material';
import { motion } from 'framer-motion';

function PageName() {
  const [state, setState] = useState();
  
  return (
    <Box className="min-h-screen bg-gradient-animated">
      <Container maxWidth="lg">
        {/* Page content */}
      </Container>
    </Box>
  );
}

export default PageName;
```

#### Form Component Template
```javascript
<Box component="form" onSubmit={handleSubmit} className="space-y-4">
  <TextField
    fullWidth
    name="fieldName"
    label="Field Label"
    value={formData.fieldName}
    onChange={handleChange}
    required
    variant="outlined"
  />
  <Button type="submit" variant="contained" fullWidth>
    Submit
  </Button>
</Box>
```

## Migration Status

### ✅ Completed
- [x] MUI Theme Setup (`theme/muiTheme.js`)
- [x] UI Component Exports (`ui/index.js`)
- [x] App.js with ThemeProvider
- [x] Login Page (MUI refactored)
- [x] Signup Page (MUI refactored)

### 🚧 In Progress
- [ ] Home Page
- [ ] Events Page
- [ ] Registration Forms
- [ ] Admin Dashboard

### 📝 TODO
- [ ] Footer Component (MUI refactor)
- [ ] ProtectedRoute (enhance with MUI)
- [ ] Add loading skeletons
- [ ] Implement error boundaries
- [ ] Add accessibility improvements

## Testing Checklist

For each refactored component:
- [ ] Visual parity with original
- [ ] All forms submit correctly
- [ ] API calls work as before
- [ ] Navigation flows preserved
- [ ] Responsive on all devices
- [ ] No console errors
- [ ] Keyboard navigation works
