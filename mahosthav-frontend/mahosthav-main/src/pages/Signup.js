import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Rocket, User, Phone, Mail, IdCard, Calendar, Users, Copy, CheckCircle } from "lucide-react";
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
  Grid,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  IconButton,
  useTheme,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
} from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useTheme as useCustomTheme } from '../contexts/ThemeContext';

function Signup() {
  const [form, setForm] = useState({
    full_name: "",
    college_id: "",
    phone: "",
    email: "",
    gender: "",
    dob: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [mhidGenerated, setMhidGenerated] = useState("");
  const [copied, setCopied] = useState(false);

  const navigate = useNavigate();
  const theme = useTheme();
  const { mode, toggleTheme } = useCustomTheme();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const handleCopyMhid = () => {
    navigator.clipboard.writeText(mhidGenerated);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    navigate("/");  // Navigate to login page
  };

  async function registerUser(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/participants/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setMhidGenerated(data.mhid);
        setDialogOpen(true);
        setSuccess("");
        setForm({
          full_name: "",
          college_id: "",
          phone: "",
          email: "",
          gender: "",
          dob: "",
        });
      } else {
        setError("❌ " + data.error);
      }
    } catch (err) {
      setError("⚠️ Server not reachable");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box 
      className="min-h-screen flex items-center justify-center p-6 relative"
      sx={{
        background: mode === 'light' 
          ? 'linear-gradient(135deg, #E3F2FD 0%, #F5F7FA 100%)' 
          : 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle at 70% 20%, #00C6A922 0%, transparent 50%), radial-gradient(circle at 30% 80%, #0077FF22 0%, transparent 50%), radial-gradient(circle at 50% 50%, #3F51B522 0%, transparent 50%)',
          pointerEvents: 'none',
        },
      }}
    >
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

      <Container maxWidth="md">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
        >
          <Paper
            elevation={0}
            className="relative overflow-hidden"
            sx={{
              p: { xs: 4, md: 6 },
              borderRadius: '24px',
              background: mode === 'light'
                ? 'rgba(255, 255, 255, 0.85)'
                : 'rgba(30, 41, 59, 0.85)',
              backdropFilter: 'blur(20px)',
              border: '1px solid',
              borderColor: mode === 'light'
                ? 'rgba(0, 198, 169, 0.1)'
                : 'rgba(0, 119, 255, 0.1)',
              boxShadow: mode === 'light'
                ? '0 20px 60px rgba(0, 198, 169, 0.08)'
                : '0 20px 60px rgba(0, 0, 0, 0.3)',
            }}
          >
            {/* Header */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <Box className="text-center mb-6">
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Box
                    className="inline-flex items-center justify-center w-20 h-20 mb-4"
                    sx={{
                      background: 'linear-gradient(135deg, #00C6A9 0%, #0077FF 100%)',
                      borderRadius: '50%',
                      boxShadow: '0 10px 40px rgba(0, 198, 169, 0.3)',
                    }}
                  >
                    <Rocket className="text-white" size={40} />
                  </Box>
                </motion.div>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 800,
                    background: mode === 'light'
                      ? 'linear-gradient(135deg, #00C6A9 0%, #0077FF 100%)'
                      : 'linear-gradient(135deg, #4DDBC4 0%, #4DA3FF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    mb: 1,
                  }}
                >
                  Join Mahotsav 2026
                </Typography>
                <Typography 
                  variant="body1" 
                  sx={{ 
                    color: theme.palette.text.secondary,
                    fontWeight: 500,
                  }}
                >
                  Register for the Ultimate Tech-Cultural Experience
                </Typography>
                {loading && (
                  <LinearProgress 
                    sx={{ 
                      mt: 2, 
                      borderRadius: 2,
                      height: 3,
                      background: 'rgba(0, 119, 255, 0.1)',
                      '& .MuiLinearProgress-bar': {
                        background: 'linear-gradient(90deg, #0077FF 0%, #00C6A9 100%)',
                      },
                    }} 
                  />
                )}
              </Box>
            </motion.div>

            {/* Alerts */}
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
            <Fade in={!!success}>
              <Alert 
                severity="success" 
                className="mb-4"
                sx={{
                  borderRadius: '12px',
                  backdropFilter: 'blur(10px)',
                  background: 'rgba(76, 175, 80, 0.1)',
                }}
              >
                {success}
              </Alert>
            </Fade>

            <Box component="form" onSubmit={registerUser} className="space-y-4">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <TextField
                  fullWidth
                  name="full_name"
                  label="Full Name"
                  placeholder="Enter your full name"
                  value={form.full_name}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <User size={20} style={{ color: theme.palette.primary.main }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      background: mode === 'light'
                        ? 'rgba(255, 255, 255, 0.6)'
                        : 'rgba(30, 41, 59, 0.4)',
                      backdropFilter: 'blur(10px)',
                    },
                  }}
                />
              </motion.div>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.35 }}
              >
                <TextField
                  fullWidth
                  name="college_id"
                  label="College ID"
                  placeholder="Enter your college ID"
                  value={form.college_id}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <IdCard size={20} style={{ color: theme.palette.primary.main }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      background: mode === 'light'
                        ? 'rgba(255, 255, 255, 0.6)'
                        : 'rgba(30, 41, 59, 0.4)',
                      backdropFilter: 'blur(10px)',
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
                  name="phone"
                  label="Phone Number"
                  placeholder="Enter your phone number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  type="tel"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Phone size={20} style={{ color: theme.palette.primary.main }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      background: mode === 'light'
                        ? 'rgba(255, 255, 255, 0.6)'
                        : 'rgba(30, 41, 59, 0.4)',
                      backdropFilter: 'blur(10px)',
                    },
                  }}
                />
              </motion.div>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.45 }}
              >
                <TextField
                  fullWidth
                  name="email"
                  label="Email"
                  placeholder="Enter your email address"
                  value={form.email}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  type="email"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Mail size={20} style={{ color: theme.palette.primary.main }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      background: mode === 'light'
                        ? 'rgba(255, 255, 255, 0.6)'
                        : 'rgba(30, 41, 59, 0.4)',
                      backdropFilter: 'blur(10px)',
                    },
                  }}
                />
              </motion.div>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <FormControl fullWidth variant="outlined" required>
                      <InputLabel>Gender</InputLabel>
                      <Select
                        name="gender"
                        value={form.gender}
                        onChange={handleChange}
                        label="Gender"
                        startAdornment={
                          <InputAdornment position="start">
                            <Users size={20} style={{ color: theme.palette.primary.main }} />
                          </InputAdornment>
                        }
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            background: mode === 'light'
                              ? 'rgba(255, 255, 255, 0.6)'
                              : 'rgba(30, 41, 59, 0.4)',
                            backdropFilter: 'blur(10px)',
                          },
                        }}
                      >
                        <MenuItem value="">Select Gender</MenuItem>
                        <MenuItem value="male">Male</MenuItem>
                        <MenuItem value="female">Female</MenuItem>
                        <MenuItem value="others">Others</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      name="dob"
                      label="Date of Birth"
                      type="date"
                      value={form.dob}
                      onChange={handleChange}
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
                        },
                      }}
                    />
                  </Grid>
                </Grid>
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.55 }}
              >
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={loading || !!success}
                  startIcon={loading ? null : <Rocket size={20} />}
                  sx={{
                    py: 1.5,
                    background: !!success 
                      ? 'linear-gradient(135deg, #4CAF50 0%, #81C784 100%)'
                      : 'linear-gradient(135deg, #00C6A9 0%, #0077FF 100%)',
                    color: '#FFFFFF',
                    fontWeight: 600,
                    textTransform: 'none',
                    fontSize: '1rem',
                    borderRadius: '12px',
                    boxShadow: '0 4px 15px rgba(0, 198, 169, 0.3)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 6px 25px rgba(0, 198, 169, 0.4)',
                    },
                    '&:active': {
                      transform: 'scale(0.98)',
                    },
                    '&.Mui-disabled': {
                      background: !!success 
                        ? 'linear-gradient(135deg, #4CAF50 0%, #81C784 100%)'
                        : 'rgba(0, 0, 0, 0.12)',
                    },
                  }}
                >
                  {loading ? 'Creating Your Account...' : (success ? 'Registration Successful!' : 'Join Mahotsav')}
                </Button>
              </motion.div>
            </Box>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Box className="text-center mt-4">
                <Typography variant="body2" color="text.secondary">
                  Already have an account?{' '}
                  <Link
                    to="/"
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
                    Sign In
                  </Link>
                </Typography>
              </Box>
            </motion.div>

            {/* Decorative gradient orbs */}
            <Box
              className="absolute -top-20 -left-20 w-40 h-40 rounded-full opacity-20"
              sx={{
                background: 'radial-gradient(circle, #00C6A9 0%, transparent 70%)',
                filter: 'blur(40px)',
                animation: 'float 8s ease-in-out infinite',
              }}
            />
            <Box
              className="absolute -bottom-20 -right-20 w-40 h-40 rounded-full opacity-20"
              sx={{
                background: 'radial-gradient(circle, #0077FF 0%, transparent 70%)',
                filter: 'blur(40px)',
                animation: 'float 8s ease-in-out infinite',
                animationDelay: '4s',
              }}
            />
          </Paper>
        </motion.div>
      </Container>

      {/* Success Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={handleDialogClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '16px',
            background: mode === 'light' 
              ? 'linear-gradient(135deg, #fff 0%, #f3f4f6 100%)'
              : 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
          }
        }}
      >
        <DialogTitle sx={{ textAlign: 'center', pt: 4 }}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.5 }}
          >
            <CheckCircle 
              size={64} 
              style={{ 
                color: '#10b981',
                marginBottom: '16px'
              }}
            />
          </motion.div>
          <Typography variant="h5" fontWeight="bold" color="primary">
            Registration Successful! 🎉
          </Typography>
        </DialogTitle>
        
        <DialogContent sx={{ textAlign: 'center', pb: 2 }}>
          <Typography variant="body1" sx={{ mb: 3 }}>
            Welcome to Mahotsav 2026! Your unique Mahotsav ID has been generated.
            Please save it for future login.
          </Typography>
          
          <Paper
            elevation={0}
            sx={{
              p: 2,
              background: mode === 'light' 
                ? 'rgba(0, 119, 255, 0.05)'
                : 'rgba(0, 119, 255, 0.1)',
              border: '2px dashed',
              borderColor: 'primary.main',
              borderRadius: '12px',
              position: 'relative'
            }}
          >
            <Typography variant="h4" fontWeight="bold" color="primary">
              {mhidGenerated}
            </Typography>
            <IconButton
              onClick={handleCopyMhid}
              sx={{
                position: 'absolute',
                right: 8,
                top: '50%',
                transform: 'translateY(-50%)',
              }}
              color="primary"
            >
              <Copy size={20} />
            </IconButton>
          </Paper>
          
          <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
            You will need this ID along with your Date of Birth to login
          </Typography>
        </DialogContent>
        
        <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
          <Button
            variant="contained"
            onClick={handleDialogClose}
            size="large"
            sx={{
              px: 4,
              background: 'linear-gradient(135deg, #0077FF 0%, #00C6A9 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #00C6A9 0%, #0077FF 100%)',
              }
            }}
          >
            Proceed to Login
          </Button>
        </DialogActions>
      </Dialog>

      {/* Copy Confirmation Snackbar */}
      <Snackbar
        open={copied}
        autoHideDuration={2000}
        onClose={() => setCopied(false)}
        message="MHID copied to clipboard!"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        sx={{
          '& .MuiSnackbarContent-root': {
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          }
        }}
      />
    </Box>
  );
}

export default Signup;
