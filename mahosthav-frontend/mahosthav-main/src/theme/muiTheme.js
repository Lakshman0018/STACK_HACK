import { createTheme, alpha } from '@mui/material/styles';

// Modern tech-inspired theme with blue/cyan/emerald palette
const getTheme = (mode) => createTheme({
  palette: {
    mode,
    primary: {
      main: '#0077FF', // Bright blue
      light: '#4DA3FF',
      dark: '#0056B3',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#00C6A9', // Emerald green
      light: '#4DDBC4',
      dark: '#00907A',
      contrastText: '#FFFFFF',
    },
    accent: {
      main: '#3F51B5', // Indigo
      light: '#6573C3',
      dark: '#2C387E',
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#F44336',
      light: '#E57373',
      dark: '#D32F2F',
    },
    warning: {
      main: '#FF9800',
      light: '#FFB74D',
      dark: '#F57C00',
    },
    info: {
      main: '#2196F3',
      light: '#64B5F6',
      dark: '#1976D2',
    },
    success: {
      main: '#4CAF50',
      light: '#81C784',
      dark: '#388E3C',
    },
    background: mode === 'light' ? {
      default: '#F5F7FA',
      paper: '#FFFFFF',
      glass: 'rgba(255, 255, 255, 0.85)',
    } : {
      default: '#0F172A',
      paper: '#1E293B',
      glass: 'rgba(30, 41, 59, 0.85)',
    },
    text: mode === 'light' ? {
      primary: '#1E293B',
      secondary: '#64748B',
      disabled: '#94A3B8',
    } : {
      primary: '#F1F5F9',
      secondary: '#CBD5E1',
      disabled: '#64748B',
    },
    divider: mode === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.08)',
    // Custom colors for gradients and effects
    gradient: {
      primary: 'linear-gradient(135deg, #0077FF 0%, #00C6A9 100%)',
      secondary: 'linear-gradient(135deg, #3F51B5 0%, #0077FF 100%)',
      accent: 'linear-gradient(135deg, #00C6A9 0%, #06FFA5 100%)',
      hover: 'linear-gradient(135deg, #4DA3FF 0%, #4DDBC4 100%)',
      mesh: 'radial-gradient(at 50% 50%, #0077FF 0%, transparent 50%), radial-gradient(at 80% 0%, #00C6A9 0%, transparent 50%), radial-gradient(at 0% 50%, #3F51B5 0%, transparent 50%)',
    },
    glass: {
      light: 'rgba(255, 255, 255, 0.15)',
      dark: 'rgba(0, 0, 0, 0.15)',
    },
  },
  typography: {
    fontFamily: '"Inter", "Poppins", "Nunito Sans", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '3rem',
      fontWeight: 700,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '2.25rem',
      fontWeight: 600,
      lineHeight: 1.25,
    },
    h3: {
      fontSize: '1.875rem',
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.35,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 500,
      lineHeight: 1.4,
    },
    h6: {
      fontSize: '1.125rem',
      fontWeight: 500,
      lineHeight: 1.4,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.43,
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  shadows: [
    'none',
    mode === 'light' ? '0 2px 4px rgba(0,0,0,0.05)' : '0 2px 4px rgba(0,0,0,0.2)',
    mode === 'light' ? '0 4px 8px rgba(0,0,0,0.08)' : '0 4px 8px rgba(0,0,0,0.25)',
    mode === 'light' ? '0 8px 16px rgba(0,0,0,0.1)' : '0 8px 16px rgba(0,0,0,0.3)',
    mode === 'light' ? '0 12px 24px rgba(0,0,0,0.12)' : '0 12px 24px rgba(0,0,0,0.35)',
    mode === 'light' ? '0 16px 32px rgba(0,0,0,0.14)' : '0 16px 32px rgba(0,0,0,0.4)',
    mode === 'light' ? '0 20px 40px rgba(0,0,0,0.16)' : '0 20px 40px rgba(0,0,0,0.45)',
    mode === 'light' ? '0 24px 48px rgba(0,0,0,0.18)' : '0 24px 48px rgba(0,0,0,0.5)',
    mode === 'light' ? '0 28px 56px rgba(0,0,0,0.2)' : '0 28px 56px rgba(0,0,0,0.55)',
    mode === 'light' ? '0 32px 64px rgba(0,0,0,0.22)' : '0 32px 64px rgba(0,0,0,0.6)',
    mode === 'light' ? '0 36px 72px rgba(0,0,0,0.24)' : '0 36px 72px rgba(0,0,0,0.65)',
    mode === 'light' ? '0 40px 80px rgba(0,0,0,0.26)' : '0 40px 80px rgba(0,0,0,0.7)',
    mode === 'light' ? '0 44px 88px rgba(0,0,0,0.28)' : '0 44px 88px rgba(0,0,0,0.75)',
    mode === 'light' ? '0 48px 96px rgba(0,0,0,0.3)' : '0 48px 96px rgba(0,0,0,0.8)',
    mode === 'light' ? '0 52px 104px rgba(0,0,0,0.32)' : '0 52px 104px rgba(0,0,0,0.85)',
    mode === 'light' ? '0 56px 112px rgba(0,0,0,0.34)' : '0 56px 112px rgba(0,0,0,0.9)',
    mode === 'light' ? '0 60px 120px rgba(0,0,0,0.36)' : '0 60px 120px rgba(0,0,0,0.95)',
    mode === 'light' ? '0 64px 128px rgba(0,0,0,0.38)' : '0 64px 128px rgba(0,0,0,1)',
    mode === 'light' ? '0 68px 136px rgba(0,0,0,0.4)' : '0 68px 136px rgba(0,0,0,1)',
    mode === 'light' ? '0 72px 144px rgba(0,0,0,0.42)' : '0 72px 144px rgba(0,0,0,1)',
    mode === 'light' ? '0 76px 152px rgba(0,0,0,0.44)' : '0 76px 152px rgba(0,0,0,1)',
    mode === 'light' ? '0 80px 160px rgba(0,0,0,0.46)' : '0 80px 160px rgba(0,0,0,1)',
    mode === 'light' ? '0 84px 168px rgba(0,0,0,0.48)' : '0 84px 168px rgba(0,0,0,1)',
    mode === 'light' ? '0 88px 176px rgba(0,0,0,0.5)' : '0 88px 176px rgba(0,0,0,1)',
    mode === 'light' ? '0 92px 184px rgba(0,0,0,0.52)' : '0 92px 184px rgba(0,0,0,1)',
  ],
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          scrollbarColor: mode === 'light' ? '#CBD5E1 #F5F7FA' : '#475569 #1E293B',
          '&::-webkit-scrollbar, & *::-webkit-scrollbar': {
            width: 8,
            height: 8,
          },
          '&::-webkit-scrollbar-thumb, & *::-webkit-scrollbar-thumb': {
            borderRadius: 8,
            backgroundColor: mode === 'light' ? '#CBD5E1' : '#475569',
            '&:hover': {
              backgroundColor: mode === 'light' ? '#94A3B8' : '#64748B',
            },
          },
          '&::-webkit-scrollbar-track, & *::-webkit-scrollbar-track': {
            borderRadius: 8,
            backgroundColor: mode === 'light' ? '#F5F7FA' : '#1E293B',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          padding: '12px 28px',
          fontSize: '0.95rem',
          fontWeight: 600,
          textTransform: 'none',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-2px)',
          },
        },
        contained: {
          background: 'linear-gradient(135deg, #0077FF 0%, #00C6A9 100%)',
          boxShadow: '0 4px 14px rgba(0, 119, 255, 0.25)',
          '&:hover': {
            background: 'linear-gradient(135deg, #0056B3 0%, #00907A 100%)',
            boxShadow: '0 6px 20px rgba(0, 119, 255, 0.35)',
          },
          '&:active': {
            transform: 'translateY(0)',
          },
        },
        outlined: {
          borderWidth: '2px',
          borderColor: mode === 'light' ? '#0077FF' : '#4DA3FF',
          color: mode === 'light' ? '#0077FF' : '#4DA3FF',
          '&:hover': {
            borderWidth: '2px',
            backgroundColor: alpha('#0077FF', 0.08),
            borderColor: mode === 'light' ? '#0056B3' : '#0077FF',
          },
        },
        text: {
          '&:hover': {
            backgroundColor: alpha('#0077FF', 0.08),
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 20,
          border: `1px solid ${theme.palette.divider}`,
          background: mode === 'light' 
            ? 'rgba(255, 255, 255, 0.8)'
            : 'rgba(30, 41, 59, 0.8)',
          backdropFilter: 'blur(20px)',
          boxShadow: mode === 'light'
            ? '0 10px 40px rgba(0, 0, 0, 0.08)'
            : '0 10px 40px rgba(0, 0, 0, 0.3)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-4px) scale(1.02)',
            boxShadow: mode === 'light'
              ? '0 20px 60px rgba(0, 119, 255, 0.15)'
              : '0 20px 60px rgba(0, 198, 169, 0.15)',
            borderColor: mode === 'light' ? '#0077FF' : '#00C6A9',
          },
        }),
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: ({ theme }) => ({
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            backgroundColor: mode === 'light' 
              ? 'rgba(255, 255, 255, 0.8)'
              : 'rgba(30, 41, 59, 0.5)',
            backdropFilter: 'blur(8px)',
            transition: 'all 0.3s ease',
            '&:hover': {
              backgroundColor: mode === 'light' 
                ? 'rgba(255, 255, 255, 0.95)'
                : 'rgba(30, 41, 59, 0.7)',
            },
            '&:hover fieldset': {
              borderColor: theme.palette.primary.light,
            },
            '&.Mui-focused': {
              backgroundColor: mode === 'light' 
                ? '#FFFFFF'
                : 'rgba(30, 41, 59, 0.9)',
              '& fieldset': {
                borderColor: theme.palette.primary.main,
                borderWidth: 2,
              },
            },
          },
          '& .MuiInputLabel-root': {
            fontWeight: 500,
          },
        }),
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundImage: 'none',
          backgroundColor: mode === 'light'
            ? 'rgba(255, 255, 255, 0.9)'
            : 'rgba(30, 41, 59, 0.9)',
          backdropFilter: 'blur(10px)',
          border: `1px solid ${theme.palette.divider}`,
        }),
        rounded: {
          borderRadius: 20,
        },
        elevation1: {
          boxShadow: mode === 'light'
            ? '0 2px 8px rgba(0, 0, 0, 0.04)'
            : '0 2px 8px rgba(0, 0, 0, 0.2)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: ({ theme }) => ({
          background: mode === 'light'
            ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(245, 247, 250, 0.95) 100%)'
            : 'linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%)',
          backdropFilter: 'blur(20px)',
          borderBottom: `1px solid ${theme.palette.divider}`,
          boxShadow: mode === 'light'
            ? '0 4px 20px rgba(0, 0, 0, 0.03)'
            : '0 4px 20px rgba(0, 0, 0, 0.3)',
          color: theme.palette.text.primary,
        }),
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: ({ theme }) => ({
          borderRadius: 0,
          backgroundColor: mode === 'light'
            ? 'rgba(255, 255, 255, 0.98)'
            : 'rgba(30, 41, 59, 0.98)',
          backdropFilter: 'blur(20px)',
          borderRight: `1px solid ${theme.palette.divider}`,
        }),
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: ({ theme }) => ({
          borderRadius: 24,
          padding: '8px',
          backgroundColor: mode === 'light'
            ? 'rgba(255, 255, 255, 0.95)'
            : 'rgba(30, 41, 59, 0.95)',
          backdropFilter: 'blur(20px)',
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: mode === 'light'
            ? '0 25px 50px rgba(0, 0, 0, 0.15)'
            : '0 25px 50px rgba(0, 0, 0, 0.5)',
        }),
      },
    },
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 12,
          fontWeight: 600,
          backgroundColor: alpha(theme.palette.primary.main, 0.1),
          color: theme.palette.primary.main,
          border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
          '&:hover': {
            backgroundColor: alpha(theme.palette.primary.main, 0.15),
          },
        }),
      },
    },
    MuiTab: {
      styleOverrides: {
        root: ({ theme }) => ({
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '0.95rem',
          marginRight: '2rem',
          minWidth: 0,
          padding: '12px 16px',
          borderRadius: '12px 12px 0 0',
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: alpha(theme.palette.primary.main, 0.08),
          },
          '&.Mui-selected': {
            color: theme.palette.primary.main,
            backgroundColor: alpha(theme.palette.primary.main, 0.04),
          },
        }),
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          minHeight: 48,
        },
        indicator: {
          backgroundColor: 'transparent',
          backgroundImage: 'linear-gradient(90deg, #0077FF 0%, #00C6A9 100%)',
          height: 3,
          borderRadius: '3px 3px 0 0',
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 12,
          border: `1px solid ${theme.palette.divider}`,
          backdropFilter: 'blur(10px)',
        }),
        standardSuccess: {
          backgroundColor: alpha('#4CAF50', 0.1),
          color: mode === 'light' ? '#2E7D32' : '#66BB6A',
        },
        standardError: {
          backgroundColor: alpha('#F44336', 0.1),
          color: mode === 'light' ? '#C62828' : '#EF5350',
        },
        standardWarning: {
          backgroundColor: alpha('#FF9800', 0.1),
          color: mode === 'light' ? '#E65100' : '#FFA726',
        },
        standardInfo: {
          backgroundColor: alpha('#2196F3', 0.1),
          color: mode === 'light' ? '#0D47A1' : '#42A5F5',
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: ({ theme }) => ({
          backgroundColor: mode === 'light' 
            ? 'rgba(30, 41, 59, 0.95)'
            : 'rgba(241, 245, 249, 0.95)',
          color: mode === 'light' ? '#F1F5F9' : '#1E293B',
          backdropFilter: 'blur(10px)',
          borderRadius: 8,
          fontSize: '0.875rem',
          padding: '8px 12px',
        }),
      },
    },
  },
});

// Export function to get theme based on mode
export default getTheme;

// Export light and dark themes
export const lightTheme = getTheme('light');
export const darkTheme = getTheme('dark');
