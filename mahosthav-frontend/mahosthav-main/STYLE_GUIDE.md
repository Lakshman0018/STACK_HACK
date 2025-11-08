# MUI + Tailwind Style Guide

## Color Palette

### Primary Colors (Purple Theme)
- **MUI Primary**: `#7c3aed` (purple-600)
- **MUI Primary Light**: `#a78bfa` (purple-400)
- **MUI Primary Dark**: `#5b21b6` (purple-800)

### Secondary Colors (Yellow/Amber Theme)
- **MUI Secondary**: `#f59e0b` (amber-500)
- **MUI Secondary Light**: `#fbbf24` (amber-400)
- **MUI Secondary Dark**: `#d97706` (amber-600)

### Accent Colors (Pink Theme)
- **Pink Primary**: `#ec4899` (pink-500)
- **Pink Light**: `#f472b6` (pink-400)
- **Pink Dark**: `#db2777` (pink-600)

### Tailwind Utility Classes
```css
/* Purple */
.text-purple-600, .bg-purple-600
.text-purple-400, .bg-purple-400
.text-purple-800, .bg-purple-800

/* Amber */
.text-amber-500, .bg-amber-500
.text-amber-400, .bg-amber-400
.text-amber-600, .bg-amber-600

/* Pink */
.text-pink-500, .bg-pink-500
.text-pink-400, .bg-pink-400
.text-pink-600, .bg-pink-600
```

## Typography

### MUI Typography Variants
- **h1**: 3rem, font-weight: 700
- **h2**: 2.25rem, font-weight: 600
- **h3**: 1.875rem, font-weight: 600
- **h4**: 1.5rem, font-weight: 600
- **h5**: 1.25rem, font-weight: 500
- **h6**: 1.125rem, font-weight: 500
- **body1**: 1rem, line-height: 1.5
- **body2**: 0.875rem, line-height: 1.43

### Font Family
```javascript
fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif'
```

## Component Styling

### Buttons
```javascript
// Primary Button
<Button
  variant="contained"
  sx={{
    background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
    color: '#581c87',
    fontWeight: 600,
    textTransform: 'none',
    borderRadius: '12px',
    '&:hover': {
      background: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
      transform: 'translateY(-2px)',
    }
  }}
>

// Secondary Button
<Button
  variant="outlined"
  sx={{
    borderWidth: '2px',
    borderColor: 'primary.main',
    color: 'primary.main',
    '&:hover': {
      borderWidth: '2px',
      backgroundColor: 'rgba(124, 58, 237, 0.05)',
    }
  }}
>
```

### Cards
```javascript
<Paper
  elevation={10}
  sx={{
    borderRadius: '16px',
    border: '1px solid',
    borderColor: 'primary.light',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
  }}
>
```

### Text Fields
```javascript
<TextField
  variant="outlined"
  sx={{
    '& .MuiOutlinedInput-root': {
      borderRadius: '12px',
      '&:hover fieldset': {
        borderColor: 'primary.light',
      },
      '&.Mui-focused fieldset': {
        borderColor: 'primary.main',
      },
    },
  }}
/>
```

## Layout Utilities (Tailwind)

### Spacing
- Padding: `p-1` to `p-12` (0.25rem to 3rem)
- Margin: `m-1` to `m-12` (0.25rem to 3rem)
- Gap: `gap-1` to `gap-12` (0.25rem to 3rem)

### Flexbox
```css
.flex
.flex-row, .flex-col
.items-center, .items-start, .items-end
.justify-center, .justify-between, .justify-around
```

### Grid
```css
.grid
.grid-cols-1, .grid-cols-2, .grid-cols-3
.gap-4, .gap-6, .gap-8
```

### Responsive Breakpoints
- `sm:` - 640px and up
- `md:` - 768px and up
- `lg:` - 1024px and up
- `xl:` - 1280px and up
- `2xl:` - 1536px and up

## Animations

### Custom CSS Animations
```css
@keyframes gradient {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

@keyframes pulse-slow {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

### Tailwind Animation Classes
```css
.animate-pulse
.animate-bounce
.animate-spin
.animate-ping
```

### Custom Animation Classes
```css
.bg-gradient-animated /* 8s gradient animation */
.animate-float /* 3s float animation */
.animate-pulse-slow /* 3s slow pulse */
```

## Glassmorphism Effects
```javascript
sx={{
  backgroundColor: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(124, 58, 237, 0.2)',
}}
```

## Gradients
```javascript
// Purple to Pink
background: 'linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)'

// Amber/Yellow
background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)'

// Purple variations
background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
```

## Form Components

### Input with Icons
```javascript
<TextField
  InputProps={{
    startAdornment: (
      <InputAdornment position="start">
        <IconComponent size={20} className="text-purple-600" />
      </InputAdornment>
    ),
  }}
/>
```

### Select Dropdown
```javascript
<FormControl fullWidth variant="outlined">
  <InputLabel>Label</InputLabel>
  <Select
    value={value}
    onChange={handleChange}
    label="Label"
  >
    <MenuItem value="">Select Option</MenuItem>
    <MenuItem value="option1">Option 1</MenuItem>
  </Select>
</FormControl>
```

## Best Practices

1. **Consistency**: Use MUI components for structure, Tailwind for spacing/layout
2. **Accessibility**: Always include proper ARIA labels and keyboard navigation
3. **Responsive**: Use Tailwind responsive prefixes for mobile-first design
4. **Performance**: Prefer sx prop over inline styles for MUI components
5. **Theming**: Use theme tokens from muiTheme.js for consistent colors

## Migration Patterns

### Old Custom Component → MUI + Tailwind
```javascript
// Before (Custom CSS)
<div className="custom-card shadow-lg rounded-lg p-4">

// After (MUI + Tailwind)
<Paper elevation={3} className="rounded-lg p-4">
```

### Form Fields
```javascript
// Before
<input className="custom-input" />

// After
<TextField variant="outlined" fullWidth />
```

### Buttons
```javascript
// Before
<button className="custom-btn">

// After
<Button variant="contained" color="primary">
```
