import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Lock, Calendar, LightbulbIcon } from 'lucide-react';
import {
  Box,
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  InputAdornment,
  Alert,
  Fade,
  IconButton,
  useTheme,
} from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';
import { useTheme as useCustomTheme } from '../contexts/ThemeContext';

function Login() {
  const [mhId, setMhId] = useState('');
  const [dob, setDob] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const theme = useTheme();
  const { mode, toggleTheme } = useCustomTheme();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mhid: mhId, dob }),
      });

      const data = await res.json();

      if (res.ok && data.ok) {
        alert("✅ Login Successful! Welcome " + data.participant.full_name);

        // Redirect After Login
        navigate('/home', { state: { participant: data.participant } });
      } else {
        setError("❌ Incorrect MHID or DOB");
      }
    } catch (error) {
      console.error(error);
      setError("⚠️ Server not reachable");
    } finally {
      setLoading(false);
    }
  };


  return (
    <Box 
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      sx={{
        background: mode === 'light' 
          ? 'linear-gradient(135deg, #F5F7FA 0%, #E3F2FD 100%)' 
          : 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle at 20% 80%, #0077FF22 0%, transparent 50%), radial-gradient(circle at 80% 20%, #00C6A922 0%, transparent 50%), radial-gradient(circle at 40% 40%, #3F51B522 0%, transparent 50%)',
          pointerEvents: 'none',
        },
      }}
    >
      {/* Floating particles */}
      <Box className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute opacity-30"
            style={{
              color: i % 2 === 0 ? '#0077FF' : '#00C6A9',
            }}
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: -100,
              rotate: 0,
              scale: Math.random() * 0.5 + 0.5,
            }}
            animate={{ 
              y: window.innerHeight + 100,
              rotate: 360,
              x: Math.random() * window.innerWidth,
            }}
            transition={{ 
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
              delay: i * 2,
            }}
          >
            <Sparkles size={30 + Math.random() * 20} />
          </motion.div>
        ))}
      </Box>

      {/* Dark mode toggle */}
      <IconButton
        sx={{
          position: 'absolute',
          top: 20,
          right: 20,
          background: theme.palette.background.glass,
          backdropFilter: 'blur(10px)',
          '&:hover': {
            background: theme.palette.action.hover,
          },
        }}
        onClick={toggleTheme}
        color="inherit"
      >
        {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
      </IconButton>

      <Container maxWidth="sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
        >
          <Paper
            elevation={0}
            className="relative overflow-hidden animate-scale-in"
            sx={{
              p: { xs: 4, md: 6 },
              borderRadius: '24px',
              background: mode === 'light'
                ? 'rgba(255, 255, 255, 0.85)'
                : 'rgba(30, 41, 59, 0.85)',
              backdropFilter: 'blur(20px)',
              border: '1px solid',
              borderColor: mode === 'light'
                ? 'rgba(0, 119, 255, 0.1)'
                : 'rgba(0, 198, 169, 0.1)',
              boxShadow: mode === 'light'
                ? '0 20px 60px rgba(0, 119, 255, 0.08)'
                : '0 20px 60px rgba(0, 0, 0, 0.3)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: mode === 'light'
                  ? '0 25px 70px rgba(0, 119, 255, 0.12)'
                  : '0 25px 70px rgba(0, 198, 169, 0.15)',
              },
            }}
          >
            {/* Logo/Header */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, type: "spring" }}
            >
              <Box className="text-center mb-8">
                <motion.div
                  animate={{
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Box
                    className="inline-flex items-center justify-center w-24 h-24 mb-4"
                    sx={{
                      background: 'linear-gradient(135deg, #0077FF 0%, #00C6A9 100%)',
                      borderRadius: '20px',
                      transform: 'rotate(-6deg)',
                      boxShadow: '0 10px 40px rgba(0, 119, 255, 0.3)',
                      position: 'relative',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        inset: -2,
                        borderRadius: '20px',
                        background: 'linear-gradient(135deg, #00C6A9 0%, #3F51B5 100%)',
                        filter: 'blur(15px)',
                        opacity: 0.5,
                        zIndex: -1,
                      },
                    }}
                  >
                    <LightbulbIcon className="text-white" size={48} />
                  </Box>
                </motion.div>
                <Typography
                  variant="h3"
                  className="font-bold mb-2"
                  sx={{
                    fontWeight: 800,
                    background: mode === 'light'
                      ? 'linear-gradient(135deg, #0077FF 0%, #00C6A9 100%)'
                      : 'linear-gradient(135deg, #4DA3FF 0%, #4DDBC4 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-0.02em',
                  }}
                >
                  Mahotsav 2026
                </Typography>
                <Typography 
                  variant="body1" 
                  sx={{ 
                    color: theme.palette.text.secondary,
                    fontWeight: 500,
                  }}
                >
                  Tech × Culture × Innovation
                </Typography>
              </Box>
            </motion.div>

            {/* Error Alert */}
            <Fade in={!!error}>
              <Alert 
                severity="error" 
                className="mb-4" 
                onClose={() => setError('')}
                sx={{
                  borderRadius: '12px',
                  backdropFilter: 'blur(10px)',
                }}
              >
                {error}
              </Alert>
            </Fade>

            <Box component="form" onSubmit={handleSubmit} className="space-y-5">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <TextField
                  fullWidth
                  label="Mahotsav ID"
                  placeholder="Enter your MH-ID"
                  value={mhId}
                  onChange={(e) => setMhId(e.target.value)}
                  required
                  variant="outlined"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock size={20} style={{ color: theme.palette.primary.main }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      background: mode === 'light'
                        ? 'rgba(255, 255, 255, 0.6)'
                        : 'rgba(30, 41, 59, 0.4)',
                      backdropFilter: 'blur(10px)',
                      '&:hover': {
                        background: mode === 'light'
                          ? 'rgba(255, 255, 255, 0.8)'
                          : 'rgba(30, 41, 59, 0.6)',
                      },
                      '&.Mui-focused': {
                        background: mode === 'light'
                          ? 'rgba(255, 255, 255, 1)'
                          : 'rgba(30, 41, 59, 0.8)',
                      },
                    },
                  }}
                />
              </motion.div>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <TextField
                  fullWidth
                  label="Date of Birth"
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  required
                  variant="outlined"
                  InputLabelProps={{
                    shrink: true,
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Calendar size={20} style={{ color: theme.palette.primary.main }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      background: mode === 'light'
                        ? 'rgba(255, 255, 255, 0.6)'
                        : 'rgba(30, 41, 59, 0.4)',
                      backdropFilter: 'blur(10px)',
                      '&:hover': {
                        background: mode === 'light'
                          ? 'rgba(255, 255, 255, 0.8)'
                          : 'rgba(30, 41, 59, 0.6)',
                      },
                      '&.Mui-focused': {
                        background: mode === 'light'
                          ? 'rgba(255, 255, 255, 1)'
                          : 'rgba(30, 41, 59, 0.8)',
                      },
                    },
                  }}
                />
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={loading}
                  sx={{
                    py: 1.5,
                    background: 'linear-gradient(135deg, #0077FF 0%, #00C6A9 100%)',
                    color: '#FFFFFF',
                    fontWeight: 600,
                    textTransform: 'none',
                    fontSize: '1rem',
                    borderRadius: '12px',
                    boxShadow: '0 4px 15px rgba(0, 119, 255, 0.3)',
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(135deg, #00C6A9 0%, #0077FF 100%)',
                      opacity: 0,
                      transition: 'opacity 0.3s ease',
                    },
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 6px 25px rgba(0, 119, 255, 0.4)',
                      '&::before': {
                        opacity: 1,
                      },
                    },
                    '&:active': {
                      transform: 'scale(0.98)',
                    },
                    '& .MuiButton-label': {
                      position: 'relative',
                      zIndex: 1,
                    },
                  }}
                >
                  {loading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="inline-block"
                    >
                      <Sparkles size={20} className="mr-2" />
                    </motion.div>
                  ) : null}
                  {loading ? 'Authenticating...' : 'Enter Mahotsav'}
                </Button>
              </motion.div>
            </Box>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Box className="mt-6 text-center">
                <Typography variant="body2" color="text.secondary">
                  New to Mahotsav?{' '}
                  <Link
                    to="/signup"
                    style={{
                      color: theme.palette.primary.main,
                      fontWeight: 600,
                      textDecoration: 'none',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = theme.palette.secondary.main;
                      e.target.style.textDecoration = 'underline';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = theme.palette.primary.main;
                      e.target.style.textDecoration = 'none';
                    }}
                  >
                    Create Account
                  </Link>
                </Typography>
              </Box>
            </motion.div>

            {/* Decorative gradient orbs */}
            <Box
              className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-30 animate-pulse"
              sx={{
                background: 'radial-gradient(circle, #0077FF 0%, transparent 70%)',
                filter: 'blur(40px)',
              }}
            />
            <Box
              className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full opacity-30 animate-pulse"
              sx={{
                background: 'radial-gradient(circle, #00C6A9 0%, transparent 70%)',
                filter: 'blur(40px)',
                animationDelay: '1s',
              }}
            />
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
}

export default Login;
