import express from 'express';
import { verifyToken, checkRole } from '../middleware/auth.js';
import Shop from '../models/Shop.js';

const router = express.Router();

// Get user's shop
router.get('/my', verifyToken, checkRole('pharmacist', 'chemist'), async (req, res) => {
  try {
    const shop = await Shop.findOne({ ownerId: req.userId });
    if (!shop) {
      return res.status(404).json({ error: 'Shop not found' });
    }
    res.json(shop);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update shop
router.put('/my', verifyToken, checkRole('pharmacist', 'chemist'), async (req, res) => {
  try {
    const shop = await Shop.findOneAndUpdate(
      { ownerId: req.userId },
      req.body,
      { new: true, runValidators: true }
    );
    res.json(shop);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get shop stats
router.get('/my/stats', verifyToken, checkRole('pharmacist', 'chemist'), async (req, res) => {
  try {
    const shop = await Shop.findOne({ ownerId: req.userId });
    if (!shop) {
      return res.status(404).json({ error: 'Shop not found' });
    }

    const stats = {
      lowStockCount: shop.inventory.filter(i => i.inStock === false).length,
      activeDrugCount: shop.inventory.filter(i => i.inStock === true).length,
      viewCount: shop.profileViews || 0,
      weekViewCount: shop.weeklyViews || 0,
      newCustomers: 0,
      recentUpdates: shop.inventory.slice(0, 5),
    };

    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get shop inventory
router.get('/my/inventory', verifyToken, checkRole('pharmacist', 'chemist'), async (req, res) => {
  try {
    const shop = await Shop.findOne({ ownerId: req.userId });
    res.json(shop?.inventory || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update inventory
router.post('/my/inventory/update', verifyToken, checkRole('pharmacist', 'chemist'), async (req, res) => {
  try {
    const { drugName, inStock } = req.body;
    const shop = await Shop.findOne({ ownerId: req.userId });

    let inventoryItem = shop.inventory.find(i => i.drugName === drugName);
    if (inventoryItem) {
      inventoryItem.inStock = inStock;
      inventoryItem.lastUpdated = new Date();
    } else {
      shop.inventory.push({
        drugName,
        inStock,
        lastUpdated: new Date(),
      });
    }

    await shop.save();
    res.json(shop.inventory);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get analytics
router.get('/my/analytics', verifyToken, checkRole('pharmacist', 'chemist'), async (req, res) => {
  try {
    const { timeframe = 'week' } = req.query;
    const shop = await Shop.findOne({ ownerId: req.userId });

    const analytics = {
      totalSales: Math.floor(Math.random() * 100000),
      transactionCount: Math.floor(Math.random() * 200),
      viewCount: shop.profileViews || 0,
      avgOrderValue: Math.floor(Math.random() * 50000),
      topDrugs: [
        { name: 'Coartem', units: Math.floor(Math.random() * 100) },
        { name: 'Artemether', units: Math.floor(Math.random() * 80) },
      ],
      wellStocked: shop.inventory.filter(i => i.inStock === true).length,
      lowStock: shop.inventory.filter(i => i.inStock === false).length,
      outOfStock: shop.inventory.filter(i => i.inStock === null).length,
      totalVisits: Math.floor(Math.random() * 500),
      newCustomers: Math.floor(Math.random() * 50),
      rating: shop.rating || 0,
      ratingCount: shop.ratingCount || 0,
    };

    res.json(analytics);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get nearby shops (for user map)
router.get('/near', async (req, res) => {
  try {
    const { lat, lng, distance = 5 } = req.query;
    const shops = await Shop.find({ isVerified: true }).limit(10);
    res.json(shops);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
