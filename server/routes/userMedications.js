import express from 'express';
import UserMedication from '../models/UserMedication.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// GET /api/user-medications/:userId - Get user's current medication
router.get('/:userId', authenticate, (req, res) => {
  try {
    const userMed = UserMedication.findByUserId(req.params.userId);

    if (!userMed) {
      return res.json({
        success: true,
        medication: null,
      });
    }

    res.json({
      success: true,
      medication: userMed,
    });
  } catch (error) {
    console.error('[v0] Get user medication error:', error);
    res.status(500).json({ error: 'Failed to fetch medication' });
  }
});

// POST /api/user-medications/:userId - Set user's medication
router.post('/:userId', authenticate, (req, res) => {
  try {
    const { medicationId, startDate, endDate, numberOfDosages } = req.body;

    if (!medicationId || !startDate || !endDate || !numberOfDosages) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (numberOfDosages < 1) {
      return res.status(400).json({ error: 'Number of dosages must be at least 1' });
    }

    const userMed = UserMedication.create(req.params.userId, {
      medicationId,
      startDate,
      endDate,
      numberOfDosages,
    });

    res.status(201).json({
      success: true,
      medication: userMed,
    });
  } catch (error) {
    console.error('[v0] Set user medication error:', error);
    res.status(500).json({ error: 'Failed to set medication' });
  }
});

// PATCH /api/user-medications/:userId/dosage/:dosageNumber - Update dosage status
router.patch('/:userId/dosage/:dosageNumber', authenticate, (req, res) => {
  try {
    const { status } = req.body;
    const dosageNumber = parseInt(req.params.dosageNumber);

    if (!status || !['pending', 'completed', 'verify'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const userMed = UserMedication.updateDosageStatus(req.params.userId, dosageNumber, status);
    if (!userMed) {
      return res.status(404).json({ error: 'Medication or dosage not found' });
    }

    res.json({
      success: true,
      medication: userMed,
    });
  } catch (error) {
    console.error('[v0] Update dosage error:', error);
    res.status(500).json({ error: 'Failed to update dosage' });
  }
});

// PUT /api/user-medications/:userId - Update user's medication
router.put('/:userId', authenticate, (req, res) => {
  try {
    const { medicationId, startDate, endDate, numberOfDosages } = req.body;

    if (!medicationId || !startDate || !endDate || !numberOfDosages) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const userMed = UserMedication.updateMedication(req.params.userId, {
      medicationId,
      startDate,
      endDate,
      numberOfDosages,
    });

    res.json({
      success: true,
      medication: userMed,
    });
  } catch (error) {
    console.error('[v0] Update user medication error:', error);
    res.status(500).json({ error: 'Failed to update medication' });
  }
});

// DELETE /api/user-medications/:userId - Delete user's medication
router.delete('/:userId', authenticate, (req, res) => {
  try {
    const success = UserMedication.delete(req.params.userId);
    if (!success) {
      return res.status(404).json({ error: 'Medication not found' });
    }

    res.json({
      success: true,
      message: 'Medication deleted successfully',
    });
  } catch (error) {
    console.error('[v0] Delete user medication error:', error);
    res.status(500).json({ error: 'Failed to delete medication' });
  }
});

export default router;
