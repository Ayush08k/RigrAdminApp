const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

/**
 * GET /api/logistics/trailers
 */
router.get('/trailers', async (req, res) => {
  try {
    const snapshot = await db.collection('shared_transports').get();
    const trailers = snapshot.docs.map(doc => doc.data());
    return res.json({ success: true, count: trailers.length, trailers });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch shared trailers' });
  }
});

/**
 * POST /api/logistics/trailers/book
 */
router.post('/trailers/book', async (req, res) => {
  try {
    const { trailerId, machineTitle, contactPhone } = req.body;
    if (!trailerId) {
      return res.status(400).json({ success: false, message: 'Trailer ID is required.' });
    }

    const booking = {
      bookingId: `BK-TR-${Date.now().toString().slice(-6)}`,
      trailerId,
      machineTitle: machineTitle || 'Heavy Equipment',
      contactPhone: contactPhone || '+91 98201 12345',
      status: 'pending_carrier_confirmation',
      requestedAt: new Date().toISOString()
    };

    return res.status(201).json({
      success: true,
      message: 'Trailer space request dispatched to carrier. Central dispatch will coordinate loading.',
      booking
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to book trailer' });
  }
});

/**
 * GET /api/logistics/service-centres
 */
router.get('/service-centres', async (req, res) => {
  try {
    const snapshot = await db.collection('service_centres').get();
    const centres = snapshot.docs.map(doc => doc.data());
    return res.json({ success: true, count: centres.length, serviceCentres: centres });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch service centres' });
  }
});

/**
 * GET /api/logistics/alerts
 */
router.get('/alerts', async (req, res) => {
  try {
    const snapshot = await db.collection('operating_alerts').get();
    const alerts = snapshot.docs.map(doc => doc.data());
    return res.json({ success: true, count: alerts.length, alerts });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch operating alerts' });
  }
});

module.exports = router;
