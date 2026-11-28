const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

/**
 * GET /api/equipment
 * List equipment in owner fleet
 */
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('equipment').get();
    const machines = snapshot.docs.map(doc => doc.data());
    return res.json({ success: true, count: machines.length, equipment: machines });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch equipment fleet' });
  }
});

/**
 * POST /api/equipment
 * Add a new machine to the fleet
 */
router.post('/', async (req, res) => {
  try {
    const { 
      title, 
      category, 
      make, 
      model, 
      year, 
      registrationNumber, 
      locationCity, 
      locationState, 
      dailyRate, 
      monthlyRate,
      specifications,
      compliance,
      photos
    } = req.body;

    if (!title || !make || !model) {
      return res.status(400).json({ success: false, message: 'Title, Make, and Model are required.' });
    }

    const newMachine = {
      id: `eq-${Date.now()}`,
      ownerId: req.body.ownerId || 'usr-rigr-owner-001',
      title,
      category: category || 'excavator',
      make,
      model,
      year: parseInt(year) || 2024,
      registrationNumber: registrationNumber || `REG-${Date.now().toString().slice(-4)}`,
      status: 'available',
      locationCity: locationCity || 'Mumbai',
      locationState: locationState || 'Maharashtra',
      dailyRate: parseFloat(dailyRate) || 12000,
      monthlyRate: parseFloat(monthlyRate) || 280000,
      currentHours: 120,
      compliance: compliance || {
        insuranceExpiryDate: '2027-10-15',
        fitnessExpiryDate: '2027-10-15'
      },
      specifications: specifications || { operatingWeight: '20 Ton' },
      photos: photos || ['https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=600&q=80'],
      createdAt: new Date().toISOString()
    };

    await db.collection('equipment').doc(newMachine.id).set(newMachine);

    return res.status(201).json({
      success: true,
      message: 'Machine successfully added to fleet.',
      machine: newMachine
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to add machine' });
  }
});

/**
 * PATCH /api/equipment/:id/status
 * Update machine status
 */
router.patch('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['available', 'on_site', 'in_transit', 'under_maintenance', 'parked'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: `Invalid status. Must be one of: ${validStatuses.join(', ')}` });
    }

    await db.collection('equipment').doc(id).update({ status });

    return res.json({
      success: true,
      message: `Equipment status updated to '${status}'`,
      equipmentId: id,
      newStatus: status
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to update equipment status' });
  }
});

/**
 * GET /api/equipment/:id/maintenance
 * Fetch maintenance history and countdown for a machine
 */
router.get('/:id/maintenance', async (req, res) => {
  try {
    const { id } = req.params;
    const snapshot = await db.collection('maintenance').where('equipmentId', '==', id).get();
    const records = snapshot.docs.map(doc => doc.data());
    return res.json({ success: true, count: records.length, records });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch maintenance records' });
  }
});

/**
 * POST /api/equipment/:id/maintenance
 * Log a new maintenance service record
 */
router.post('/:id/maintenance', async (req, res) => {
  try {
    const { id } = req.params;
    const { serviceType, operatingHours, cost, vendorName, notes, nextDueHours } = req.body;

    const newRecord = {
      id: `maint-${Date.now()}`,
      equipmentId: id,
      serviceDate: new Date().toISOString().split('T')[0],
      serviceType: serviceType || 'routine_250h',
      operatingHours: parseInt(operatingHours) || 2500,
      cost: parseFloat(cost) || 14500,
      vendorName: vendorName || 'RIGR Mobile Service Partner',
      notes: notes || 'Routine maintenance and diagnostic test completed.',
      nextDueHours: parseInt(nextDueHours) || ((parseInt(operatingHours) || 2500) + 250)
    };

    await db.collection('maintenance').doc(newRecord.id).set(newRecord);

    return res.status(201).json({
      success: true,
      message: 'Maintenance record saved to equipment logbook.',
      record: newRecord
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to log maintenance' });
  }
});

module.exports = router;
