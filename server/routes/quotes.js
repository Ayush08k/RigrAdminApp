const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

/**
 * GET /api/quotes/requirements
 * List open client tenders and project requirements
 */
router.get('/requirements', async (req, res) => {
  try {
    const snapshot = await db.collection('requirements').get();
    const requirements = snapshot.docs.map(doc => doc.data());
    return res.json({ success: true, count: requirements.length, requirements });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch requirements' });
  }
});

/**
 * GET /api/quotes/history
 * List owner's submitted bids
 */
router.get('/history', async (req, res) => {
  try {
    const snapshot = await db.collection('quotes').get();
    const quotes = snapshot.docs.map(doc => doc.data());
    return res.json({ success: true, count: quotes.length, quotes });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch quotes history' });
  }
});

/**
 * POST /api/quotes
 * Submit quotation bid against open tender
 */
router.post('/', async (req, res) => {
  try {
    const { 
      requirementId, 
      equipmentId, 
      equipmentTitle, 
      clientName, 
      monthlyBidRate, 
      mobilizationDays, 
      operatorIncluded, 
      notes 
    } = req.body;

    if (!requirementId || !monthlyBidRate) {
      return res.status(400).json({ success: false, message: 'Requirement ID and Monthly Bid Rate are required.' });
    }

    const newQuote = {
      id: `quote-${Date.now()}`,
      requirementId,
      equipmentId: equipmentId || 'eq-001',
      equipmentTitle: equipmentTitle || 'Equipment Tender Bid',
      clientName: clientName || 'Verified Project Contractor',
      monthlyBidRate: parseFloat(monthlyBidRate),
      mobilizationDays: parseInt(mobilizationDays) || 3,
      operatorIncluded: !!operatorIncluded,
      notes: notes || 'Submitted via RIGR platform',
      status: 'submitted',
      submittedAt: new Date().toISOString()
    };

    await db.collection('quotes').doc(newQuote.id).set(newQuote);

    return res.status(201).json({
      success: true,
      message: 'Bid submitted successfully to client.',
      quote: newQuote
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to submit quote' });
  }
});

module.exports = router;
