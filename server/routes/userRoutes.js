import express from 'express';
import User from '../models/User.js';
import { authenticate, requireRole, verifyToken} from '../middleware/auth.js';

const router = express.Router();



// Get user profile
router.get('/profile', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update user profile
router.put('/profile', verifyToken, async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const user = await User.findByIdAndUpdate(
      req.userId,
      { name, email, phone },
      { new: true, runValidators: true }
    );
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get('/search', authenticate, async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ error: 'Email query required' });

    // Ensure case-insensitive search
    const user = await User.findOne({ email: email.toLowerCase() });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const userData = typeof User.sanitize === 'function' ? User.sanitize(user) : user;

    res.json({
      success: true,
      user: {
        _id: userData._id,
        name: userData.name,
        email: userData.email
      }
    });
  } catch (error) {
    console.error('[v0] Search user error:', error);
    res.status(500).json({ error: 'Failed to search user' });
  }
});

// GET /api/users/role/:role - Get users by role (Must be ABOVE /:id)
router.get('/role/:role', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const users = await User.find({ role: req.params.role });
    res.json({
      success: true,
      users,
      count: users.length,
    });
  } catch (error) {
    console.error('[v0] Get users by role error:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// GET /api/users - Get all users (admin/partner search)
router.get('/', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const users = await User.find({}).select('_id name email phone role');
    res.json({
      success: true,
      users,
      count: users.length,
    });
  } catch (error) {
    console.error('[v0] Get users error:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// GET /api/users/:id - Get user by ID (Dynamic route goes at the BOTTOM)
router.get('/:id', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const userData = typeof User.sanitize === 'function' ? User.sanitize(user) : user;
    res.json({
      success: true,
      user: userData,
    });
  } catch (error) {
    console.error('[v0] Get user error:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// DELETE /api/users/:id - Delete user (admin)
router.get('/search', authenticate, async (req, res) => {
  try {
    const { email, phone } = req.query;
    
    // Build search query
    let query = {};
    
    if (email) {
      query.email = email.toLowerCase();
    } else if (phone) {
      query.phone = phone;
    } else {
      return res.status(400).json({ error: 'Email or phone query required' });
    }

    // ✅ Search by email OR phone
    const user = await User.findOne(query);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const userData = typeof User.sanitize === 'function' ? User.sanitize(user) : user;

    res.json({
      success: true,
      user: {
        _id: userData._id,
        name: userData.name,
        email: userData.email,
        phone: userData.phone
      }
    });
  } catch (error) {
    console.error('[v0] Search user error:', error);
    res.status(500).json({ error: 'Failed to search user' });
  }
});

export default router;