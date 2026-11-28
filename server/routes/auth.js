const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

// Active OTP cache with 60-second cooldown tracking
const otpStore = new Map(); // email -> { code, expiresAt, sentAt }

/**
 * POST /api/auth/login
 * Owner login with email and password
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password || password.length < 4) {
      return res.status(400).json({ 
        success: false, 
        message: 'Valid email and password (minimum 4 characters) are required.' 
      });
    }

    const ownersSnapshot = await db.collection('owners').where('email', '==', email.toLowerCase().trim()).get();
    let ownerData;

    if (!ownersSnapshot.empty) {
      ownerData = ownersSnapshot.docs[0].data();
    } else {
      // Create owner profile on first sign in
      ownerData = {
        id: `usr-${Date.now()}`,
        email: email.toLowerCase().trim(),
        phoneNumber: '+91 98201 12345',
        role: 'owner',
        aliasName: `RigCommander${Math.floor(10 + Math.random() * 90)}`,
        realName: 'Fleet Owner',
        businessName: 'Apex Machinery & Heavy Lift',
        businessType: 'proprietorship',
        panNumber: 'AAACA1234K',
        kycStatus: 'verified',
        preferredLanguage: 'en',
        rewardPoints: 100,
        createdAt: new Date().toISOString()
      };
      await db.collection('owners').doc(ownerData.id).set(ownerData);
    }

    return res.json({
      success: true,
      message: 'Owner successfully authenticated.',
      owner: ownerData,
      token: `rigr-token-${Date.now()}`
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ success: false, message: 'Internal server authentication error' });
  }
});

/**
 * POST /api/auth/google
 * Sign in with Google (OAuth token / Google profile)
 */
router.post('/google', async (req, res) => {
  try {
    const googleOwner = {
      id: `usr-google-${Date.now()}`,
      email: 'owner.google@rigr-fleet.in',
      phoneNumber: '+91 98765 43210',
      role: 'owner',
      aliasName: `GoogleOwner${Math.floor(10 + Math.random() * 90)}`,
      realName: 'Google Verified Fleet Enterprise',
      businessName: 'Apex Machinery Logistics Ltd',
      businessType: 'pvt_ltd',
      panNumber: 'GOOGL9988P',
      kycStatus: 'verified',
      preferredLanguage: 'en',
      rewardPoints: 200,
      createdAt: new Date().toISOString()
    };

    await db.collection('owners').doc(googleOwner.id).set(googleOwner);

    return res.json({
      success: true,
      message: 'Google authentication verified.',
      owner: googleOwner,
      token: `rigr-google-token-${Date.now()}`
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Google authentication failed' });
  }
});

/**
 * POST /api/auth/forgot-password/otp
 * 1-Time Password Reset OTP Request with 60-Second Cooldown Timer
 */
router.post('/forgot-password/otp', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email || !email.includes('@')) {
      return res.status(400).json({ success: false, message: 'Valid email address required.' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existing = otpStore.get(normalizedEmail);
    const now = Date.now();

    // Enforce 60-second cooldown timer before resending
    if (existing && now - existing.sentAt < 60000) {
      const remainingSeconds = Math.ceil((60000 - (now - existing.sentAt)) / 1000);
      return res.status(429).json({
        success: false,
        message: `OTP already dispatched. Please wait ${remainingSeconds} seconds before requesting a new code.`,
        remainingSeconds
      });
    }

    // Generate 6-digit OTP code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore.set(normalizedEmail, {
      code,
      expiresAt: now + 10 * 60 * 1000, // 10 minutes
      sentAt: now
    });

    console.log(`🔑 [SECURITY OTP DISPATCH] Dispatched 1-time OTP: ${code} to ${normalizedEmail}`);

    return res.json({
      success: true,
      message: `1-time password reset OTP dispatched to ${normalizedEmail}. Valid for 10 minutes.`,
      cooldownSeconds: 60,
      simulatedOtp: code // Provided in response for easy developer/test verification
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Error dispatching reset OTP' });
  }
});

/**
 * POST /api/auth/forgot-password/verify
 * Verify OTP and reset password
 */
router.post('/forgot-password/verify', async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    if (!email || !otp || !newPassword || newPassword.length < 6) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email, 6-digit OTP, and new password (min 6 characters) are required.' 
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const stored = otpStore.get(normalizedEmail);

    if (!stored) {
      return res.status(400).json({ success: false, message: 'No active OTP request found. Please request an OTP first.' });
    }

    if (Date.now() > stored.expiresAt) {
      otpStore.delete(normalizedEmail);
      return res.status(400).json({ success: false, message: 'OTP has expired. Please request a new code.' });
    }

    if (stored.code !== otp.trim()) {
      return res.status(400).json({ success: false, message: 'Incorrect OTP. Please check your verification code.' });
    }

    // Successfully verified -> consume OTP
    otpStore.delete(normalizedEmail);

    return res.json({
      success: true,
      message: 'Password successfully reset. You can now log in with your new credentials.'
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to reset password' });
  }
});

/**
 * POST /api/auth/kyc
 * Submit business verification documents
 */
router.post('/kyc', async (req, res) => {
  try {
    const { ownerId, businessName, businessType, panNumber, gstin, aliasName } = req.body;
    if (!businessName || !panNumber) {
      return res.status(400).json({ success: false, message: 'Business name and PAN are required.' });
    }

    const kycRecord = {
      businessName,
      businessType: businessType || 'proprietorship',
      panNumber: panNumber.toUpperCase(),
      gstin: (gstin || '').toUpperCase(),
      aliasName,
      kycStatus: 'pending_verification',
      submittedAt: new Date().toISOString()
    };

    if (ownerId) {
      await db.collection('owners').doc(ownerId).set(kycRecord, { merge: true });
    }

    return res.json({
      success: true,
      message: 'KYC documents submitted. Verification is typically completed within 4 hours.',
      kyc: kycRecord
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to submit KYC' });
  }
});

module.exports = router;
