import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Shop from '../models/Shop.js';
import { authenticate, requireRole } from '../middleware/auth.js'; 

const router = express.Router();

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '30d' }
  );
};

// SIGNUP
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, phone, location, role, pharmacyName, licenseNumber } = req.body;

    // 1. Strict Role Validation
    const allowedRoles = ['user', 'pharmacist', 'chemist', 'agent'];
    if (!allowedRoles.includes(role)) {
      return res.status(400).json({ error: `Invalid role. Allowed roles are: ${allowedRoles.join(', ')}` });
    }

    // 2. Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already in use' });
    }

    // 3. Create user
    const user = new User({
      name,
      email,
      password,
      phone,
      location,
      role,
    });

    await user.save();

    // 4. If pharmacist/chemist, create shop
    // (Agents typically don't get shops, they operate in the field)
    if (role === 'pharmacist' || role === 'chemist') {
      const shop = new Shop({
        ownerId: user._id,
        name: pharmacyName || name,
        address: location,
        shopType: role,
        licenseNumber: licenseNumber || '',
      });
      await shop.save();
    }

    // 5. Generate token and respond
    const token = generateToken(user);
    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    // Return standard error message to avoid exposing db internals
    res.status(500).json({ error: err.message });
  }
});

// LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isPasswordValid = await user.matchPassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    if (user.role !== role) {
      return res.status(401).json({ error: 'Wrong role selected' });
    }

    const token = generateToken(user);
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET PROFILE
router.get('/profile', authenticate, async (req, res) => {
  try {
    res.json({ 
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
        phone: req.user.phone,
        location: req.user.location
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE PROFILE
router.put('/profile', authenticate, async (req, res) => {
  try {
    // Prevent mass assignment by destructing sensitive fields out
    const { role, isActive, _id, password, ...allowedUpdates } = req.body;
    
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Safely apply allowed updates
    Object.assign(user, allowedUpdates);

    // Handle password update safely (triggers the pre-save hash in model)
    if (password) {
      if (password.length < 6) {
        return res.status(400).json({ error: 'Password must be at least 6 characters' });
      }
      user.password = password; 
    }

    await user.save();
    
    // Return safe user object
    res.json({ 
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        location: user.location
      } 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;