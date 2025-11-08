const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'mahotsav-admin-secret-key-2025';

/**
 * Middleware to verify admin JWT token
 */
const adminAuth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix
    
    const decoded = jwt.verify(token, JWT_SECRET);
    
    if (!decoded.username || !decoded.isAdmin) {
      return res.status(403).json({ error: 'Invalid admin token' });
    }

    req.admin = { username: decoded.username };
    next();
  } catch (err) {
    console.error('Admin auth error:', err);
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
};

module.exports = { adminAuth, JWT_SECRET };
