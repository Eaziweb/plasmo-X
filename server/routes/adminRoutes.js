import express from 'express';
import User from '../models/User.js';
import Fact from '../models/Fact.js';
import Medication from '../models/Medication.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All admin routes require authentication + admin role
router.use(authenticate);
router.use((req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin access only' });
  next();
});

// ==================== USERS ====================

// Get all non-admin users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: 'admin' } })
      .select('-password')
      .sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== FACTS ====================

// Add Fact
router.post('/facts', async (req, res) => {
  try {
    const { content, category } = req.body;
    if (!content) return res.status(400).json({ error: 'Content is required' });
    const fact = await Fact.create({
      content,
      category: category || 'General',
      createdBy: req.user._id
    });
    res.status(201).json(fact);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get Facts (also accessible by authenticated users for home screen)
router.get('/facts', async (req, res) => {
  try {
    const facts = await Fact.find().sort({ createdAt: -1 }).limit(20);
    res.json(facts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete Fact
router.delete('/facts/:id', async (req, res) => {
  try {
    await Fact.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== MEDICATIONS ====================

// Get all medications with user info
router.get('/medications', async (req, res) => {
  try {
    const medications = await Medication.find()
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(medications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== STATS ====================

// Overview stats
router.get('/stats', async (req, res) => {
  try {
    const [totalUsers, totalFacts, totalMeds, activeMeds] = await Promise.all([
      User.countDocuments({ role: { $ne: 'admin' } }),
      Fact.countDocuments(),
      Medication.countDocuments(),
      Medication.countDocuments({ status: 'active' }),
    ]);
    res.json({ totalUsers, totalFacts, totalMeds, activeMeds });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;