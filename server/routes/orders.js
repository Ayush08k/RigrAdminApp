const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

/**
 * GET /api/orders
 * Fetch rental fulfillment orders
 */
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('orders').get();
    const orders = snapshot.docs.map(doc => doc.data());
    return res.json({ success: true, count: orders.length, orders });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch rental orders' });
  }
});

/**
 * PATCH /api/orders/:id/milestone
 * Advance milestone in rental pipeline
 */
router.patch('/:id/milestone', async (req, res) => {
  try {
    const { id } = req.params;
    const { milestone, notes } = req.body;

    const validMilestones = ['confirmed', 'dispatched', 'active_on_site', 'completed'];
    if (!validMilestones.includes(milestone)) {
      return res.status(400).json({ success: false, message: `Invalid milestone. Must be one of: ${validMilestones.join(', ')}` });
    }

    const orderDoc = await db.collection('orders').doc(id).get();
    if (!orderDoc.exists) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    const order = orderDoc.data();
    const newMilestoneEntry = {
      status: milestone,
      timestamp: new Date().toISOString(),
      notes: notes || `Milestone updated to ${milestone}`
    };

    const updatedMilestones = [...(order.milestones || []), newMilestoneEntry];
    await db.collection('orders').doc(id).update({
      fulfillmentStatus: milestone,
      milestones: updatedMilestones
    });

    return res.json({
      success: true,
      message: `Order milestone advanced to '${milestone}'`,
      orderId: id,
      newMilestone: milestone
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to advance order milestone' });
  }
});

/**
 * GET /api/orders/:id/roi
 * Fetch ROI financial breakdown
 */
router.get('/:id/roi', async (req, res) => {
  try {
    const { id } = req.params;
    const snapshot = await db.collection('roi_analytics').where('orderId', '==', id).get();
    
    if (snapshot.empty) {
      // Default sample calculation
      return res.json({
        success: true,
        roi: {
          orderId: id,
          equipmentTitle: 'Heavy Machinery Order',
          orderCode: `ORD-${id}`,
          grossRevenue: 950000,
          fuelCost: 0,
          operatorSalary: 55000,
          maintenanceExpense: 22000,
          emiExpense: 140000,
          platformFee: 28500,
          netProfit: 704500,
          roiPercentage: 74.2
        }
      });
    }

    return res.json({ success: true, roi: snapshot.docs[0].data() });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch ROI analytics' });
  }
});

module.exports = router;
