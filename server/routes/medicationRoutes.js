import express from 'express';
import Medication from '../models/Medication.js';
import { authenticate } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Mock SMS Helper
const sendSMS = async (phone, message) => {
  console.log(`[SMS Mock] Sending to ${phone}: ${message}`);
};

// ✅ Apply authentication to all routes EXCEPT public ones
// Move this AFTER defining any public routes
router.use(authenticate);

// GET: My medications
router.get('/my', async (req, res) => {
  try {
    const meds = await Medication.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(meds);
  } catch (error) {
    console.error('Get Meds Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST: Create new medication plan
router.post('/', async (req, res) => {
  try {
    const { name, startDate, dosesPerDay, totalDays, doses, startTime } = req.body;

    // Validation Check
    if (!name || !startDate || !doses) {
      return res.status(400).json({ error: 'Missing required fields: name, startDate, doses' });
    }

    // Deactivate previous active meds
    await Medication.updateMany(
      { userId: req.user._id, status: 'active' },
      { status: 'expired' }
    );

    const med = await Medication.create({
      userId: req.user._id,
      name,
      startDate: new Date(startDate),
      startTime: startTime || '08:00',
      dosesPerDay: parseInt(dosesPerDay) || 2,
      totalDays: parseInt(totalDays) || 3,
      doses: doses || [],
      status: 'active'
    });

    res.status(201).json(med);
  } catch (error) {
    console.error('Create Med Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST: Verify Dose (With Photo)
router.post('/:id/verify-dose', upload.single('photo'), async (req, res) => {
  try {
    const { doseIndex } = req.body;
    
    const med = await Medication.findOne({ _id: req.params.id, userId: req.user._id });
    
    if (!med) return res.status(404).json({ error: 'Medication not found' });
    if (!med.doses || med.doses.length === 0) return res.status(400).json({ error: 'No doses found' });

    const index = parseInt(doseIndex);
    const currentDose = med.doses[index];
    
    if (!currentDose) return res.status(400).json({ error: 'Invalid dose index' });

    // Create new dose object with updates
    const updatedDose = {
      ...currentDose.toObject(),
      taken: true,
      takenAt: new Date()
    };

    // Save Photo URL
    if (req.file) {
      updatedDose.photoUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
      updatedDose.verified = true;
    }

    // Update the dose
    med.doses[index] = updatedDose;
    await med.save();

    // Trigger Accountability Notification
    if (req.user.accountabilityPartner?.phone) {
      sendSMS(
        req.user.accountabilityPartner.phone, 
        `Update: ${req.user.name} just took dose #${index + 1} of ${med.name}.`
      );
    }

    res.json(med);
  } catch (error) {
    console.error('Verify Dose Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// PUT: Claim Reward
router.put('/:id/claim-reward', async (req, res) => {
  try {
    const med = await Medication.findOne({ _id: req.params.id, userId: req.user._id });
    
    if (!med) return res.status(404).json({ error: 'Not found' });
    
    if (med.status !== 'completed') return res.status(400).json({ error: 'Treatment not completed' });
    if (med.rewardClaimed) return res.status(400).json({ error: 'Reward already claimed' });

    console.log(`[REWARD] Data Top-up for user ${req.user.email}`);
    
    med.rewardClaimed = true;
    med.rewardClaimedAt = new Date();
    await med.save();

    res.json({ success: true, message: 'Data top-up request sent successfully!' });
  } catch (error) {
    console.error('Claim Reward Error:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;