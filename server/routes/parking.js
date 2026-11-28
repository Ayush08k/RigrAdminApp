const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

/**
 * GET /api/parking/yards
 */
router.get('/yards', async (req, res) => {
  try {
    const snapshot = await db.collection('parking_yards').get();
    const yards = snapshot.docs.map(doc => doc.data());
    return res.json({ success: true, count: yards.length, yards });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch staging yards' });
  }
});

/**
 * GET /api/parking/records
 */
router.get('/records', async (req, res) => {
  try {
    const snapshot = await db.collection('parking_records').get();
    const records = snapshot.docs.map(doc => doc.data());
    return res.json({ success: true, count: records.length, records });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch parking records' });
  }
});

/**
 * POST /api/parking/check-in
 */
router.post('/check-in', async (req, res) => {
  try {
    const { equipmentId, equipmentTitle, yardName, city } = req.body;
    if (!equipmentId || !yardName) {
      return res.status(400).json({ success: false, message: 'Equipment and yard are required.' });
    }

    const slotNumber = `Slot-${String.fromCharCode(65 + Math.floor(Math.random() * 6))}-${Math.floor(Math.random() * 30 + 1)}`;
    const newRecord = {
      id: `prk-${Date.now()}`,
      equipmentId,
      equipmentTitle: equipmentTitle || 'Heavy Equipment',
      yardName,
      city: city || 'Hub Depot',
      slotNumber,
      checkInDate: new Date().toISOString(),
      status: 'parked_active',
      securityContact: 'RIGR Yard Desk (+91 1800 200 4880)',
      dailyCharge: 350
    };

    await db.collection('parking_records').doc(newRecord.id).set(newRecord);
    // Update machine status in fleet
    await db.collection('equipment').doc(equipmentId).update({ status: 'parked' }).catch(() => {});

    return res.status(201).json({
      success: true,
      message: `Machine parked at ${yardName} in ${slotNumber}`,
      record: newRecord
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to park equipment' });
  }
});

/**
 * POST /api/parking/gate-pass
 */
router.post('/gate-pass', async (req, res) => {
  try {
    const { recordId } = req.body;
    if (!recordId) {
      return res.status(400).json({ success: false, message: 'Parking record ID is required.' });
    }

    await db.collection('parking_records').doc(recordId).update({
      status: 'checked_out',
      checkedOutDate: new Date().toISOString()
    });

    const passNumber = `GATE-PASS-${Date.now().toString().slice(-6)}`;
    return res.json({
      success: true,
      message: 'Digital departure gate pass issued to yard security desk.',
      gatePassNumber: passNumber,
      validUntil: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to issue gate pass' });
  }
});

module.exports = router;
