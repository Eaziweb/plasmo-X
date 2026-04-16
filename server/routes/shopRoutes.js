import express from 'express';
import { authenticate } from '../middleware/auth.js';
import Shop from '../models/Shop.js';

const router = express.Router();

// Get shops near user coordinates
router.get('/near', authenticate, async (req, res) => {
  try {
    // Expecting query params: lng, lat, maxDistance (meters), drugFilter
    const { lng, lat, maxDistance = 5000, drugFilter } = req.query;

    if (!lng || !lat) return res.status(400).json({ error: 'Coordinates (lng/lat) required' });

    let query = {
      location: {
        $near: {
          $geometry: { type: "Point", coordinates: [parseFloat(lng), parseFloat(lat)] },
          $maxDistance: parseInt(maxDistance)
        }
      }
    };

    // Filter by specific drug availability if requested
    if (drugFilter && drugFilter !== 'All') {
      query['stock.drugName'] = drugFilter;
      query['stock.inStock'] = true;
    }

    const shops = await Shop.find(query);
    res.json(shops);
  } catch (error) {
    console.error('Fetch shops error:', error);
    res.status(500).json({ error: 'Failed to fetch drug outlets' });
  }
});

// Seed Mock Shops (Development helper)
router.post('/seed', authenticate, async (req, res) => {
  try {
    await Shop.deleteMany({});
    const shops = [
      {
        name: 'HealthPlus Pharmacy',
        address: '12 Broad Street',
        location: { type: 'Point', coordinates: [3.385, 6.455] },
        openingHours: '8am-10pm',
        rating: 4.5,
        stock: [{ drugName: 'Coartem', inStock: true }, { drugName: 'Artemether', inStock: true }]
      },
      {
        name: 'Roxy Chemist',
        address: '45 Marina',
        location: { type: 'Point', coordinates: [3.382, 6.452] },
        openingHours: '7am-9pm',
        rating: 4.2,
        stock: [{ drugName: 'Lonart', inStock: true }]
      }
    ];
    await Shop.insertMany(shops);
    res.json({ message: 'Shops seeded successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;