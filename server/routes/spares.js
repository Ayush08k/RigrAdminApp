const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

/**
 * GET /api/spares/rfq
 */
router.get('/rfq', async (req, res) => {
  try {
    const snapshot = await db.collection('spare_parts_rfq').get();
    const rfqs = snapshot.docs.map(doc => doc.data());
    return res.json({ success: true, count: rfqs.length, rfqs });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch spare parts RFQs' });
  }
});

/**
 * POST /api/spares/rfq
 */
router.post('/rfq', async (req, res) => {
  try {
    const { partName, machineMakeModel, quantity, locationCity, urgency } = req.body;
    if (!partName || !machineMakeModel) {
      return res.status(400).json({ success: false, message: 'Part name and machine model are required.' });
    }

    const newRfq = {
      id: `rfq-${Date.now()}`,
      ownerId: req.body.ownerId || 'usr-rigr-owner-001',
      partName,
      machineMakeModel,
      quantity: parseInt(quantity) || 1,
      urgency: urgency || 'critical_breakdown',
      locationCity: locationCity || 'Pune',
      status: 'open',
      createdAt: new Date().toISOString()
    };

    await db.collection('spare_parts_rfq').doc(newRfq.id).set(newRfq);

    return res.status(201).json({
      success: true,
      message: 'Spare parts RFQ dispatched to certified equipment parts dealers.',
      rfq: newRfq
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to create spare parts RFQ' });
  }
});

/**
 * GET /api/spares/unused
 */
router.get('/unused', async (req, res) => {
  try {
    const snapshot = await db.collection('unused_spares').get();
    const spares = snapshot.docs.map(doc => doc.data());
    return res.json({ success: true, count: spares.length, spares });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch unused spares' });
  }
});

/**
 * POST /api/spares/unused
 */
router.post('/unused', async (req, res) => {
  try {
    const { partName, price, partCategory, condition, suitableMachines, sellerAlias, sellerCity, photoUrl } = req.body;
    if (!partName || !price) {
      return res.status(400).json({ success: false, message: 'Part title and price are required.' });
    }

    const newSpare = {
      id: `spare-${Date.now()}`,
      sellerAlias: sellerAlias || 'OwnerSeller',
      sellerCity: sellerCity || 'Pune',
      partName,
      partCategory: partCategory || 'hydraulic',
      condition: condition || 'brand_new',
      price: parseFloat(price),
      suitableMachines: suitableMachines || 'Heavy Machinery',
      photoUrl: photoUrl || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80',
      isAvailable: true,
      createdAt: new Date().toISOString()
    };

    await db.collection('unused_spares').doc(newSpare.id).set(newSpare);

    return res.status(201).json({
      success: true,
      message: 'Surplus spare listed on owner-to-owner marketplace.',
      spare: newSpare
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to list spare part' });
  }
});

/**
 * GET /api/spares/manuals
 */
router.get('/manuals', async (req, res) => {
  try {
    const snapshot = await db.collection('parts_manuals').get();
    const manuals = snapshot.docs.map(doc => doc.data());
    return res.json({ success: true, count: manuals.length, manuals });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch parts manuals' });
  }
});

/**
 * POST /api/spares/manuals
 */
router.post('/manuals', async (req, res) => {
  try {
    const { equipmentMake, equipmentModel, year } = req.body;
    if (!equipmentMake || !equipmentModel) {
      return res.status(400).json({ success: false, message: 'Equipment make and model are required.' });
    }

    const newReq = {
      id: `pman-${Date.now()}`,
      equipmentMake,
      equipmentModel,
      year: parseInt(year) || 2023,
      status: 'searching',
      requestedAt: new Date().toISOString()
    };

    await db.collection('parts_manuals').doc(newReq.id).set(newReq);

    return res.status(201).json({
      success: true,
      message: 'Parts manual request received. RIGR technical documentation desk will locate the PDF.',
      request: newReq
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to request manual' });
  }
});

module.exports = router;
