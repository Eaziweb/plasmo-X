// middleware/auth.js
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// ✅ SINGLE verifyToken function (keep only this one)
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

// ✅ This is your authenticate function (renamed from verifyToken)
export const authenticate = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
      
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(404).json({ error: 'User not found' });
      }

      return next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({ error: 'Not authorized, token failed' });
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
    // Use either req.userRole (from verifyToken) or req.user.role (from authenticate)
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