// middleware/auth.js
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// ✅ SINGLE verifyToken function
export const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.userId = decoded.id;
    req.userRole = decoded.role;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// ✅ Updated authenticate with better error handling
export const authenticate = async (req, res, next) => {
  let token;

  // Check for token in headers
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      
      if (!token) {
        return res.status(401).json({ error: 'No token provided' });
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
      
      const user = await User.findById(decoded.id).select('-password');
      
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      // Check if user is active
      if (user.isActive === false) {
        return res.status(401).json({ error: 'Account is deactivated' });
      }
      
      req.user = user;
      req.userId = user._id;
      req.userRole = user.role;
      
      return next();
      
    } catch (error) {
      console.error('Auth middleware error:', error.message);
      
      if (error.name === 'JsonWebTokenError') {
        return res.status(401).json({ error: 'Invalid token' });
      }
      if (error.name === 'TokenExpiredError') {
        return res.status(401).json({ error: 'Token expired' });
      }
      
      return res.status(401).json({ error: 'Not authorized' });
    }
  }
  
  return res.status(401).json({ error: 'Not authorized, no token' });
};

// ✅ Role checking middleware
export const requireRole = (role) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    if (req.user.role !== role) {
      return res.status(403).json({ error: 'Access denied: insufficient permissions' });
    }

    next();
  };
};

// ✅ Check multiple roles
export const checkRole = (...allowedRoles) => {
  return (req, res, next) => {
    const userRole = req.userRole || req.user?.role;
    
    if (!userRole) {
      return res.status(401).json({ error: 'User role not found' });
    }
    
    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({ error: 'Not authorized for this action' });
    }
    next();
  };
};