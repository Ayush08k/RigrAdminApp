const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

// Indian 10-digit mobile number detection & masking regex
const PHONE_REGEX = /(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}|\b[6-9]\d{9}\b/g;

// Abusive language & profanity keywords
const BANNED_WORDS = [
  'chutiya', 'bhosdike', 'madarchod', 'behenchod', 'harami',
  'fuck', 'shit', 'asshole', 'bastard', 'scam', 'fraud'
];

function sanitizeContent(text) {
  if (!text) return { sanitizedText: '', hasMaskedPhone: false, hasFilteredProfanity: false };

  let sanitized = text;
  let hasMaskedPhone = false;
  let hasFilteredProfanity = false;

  // Mask phone numbers
  if (PHONE_REGEX.test(sanitized)) {
    hasMaskedPhone = true;
    sanitized = sanitized.replace(PHONE_REGEX, '[PHONE PROTECTED - KEEP DEALS ON RIGR]');
  }

  // Filter abusive words
  for (const word of BANNED_WORDS) {
    const wordRegex = new RegExp(`\\b${word}\\b`, 'gi');
    if (wordRegex.test(sanitized)) {
      hasFilteredProfanity = true;
      sanitized = sanitized.replace(wordRegex, '***');
    }
  }

  return { sanitizedText: sanitized, hasMaskedPhone, hasFilteredProfanity };
}

/**
 * GET /api/community/posts
 */
router.get('/posts', async (req, res) => {
  try {
    const snapshot = await db.collection('community_posts').get();
    const posts = snapshot.docs.map(doc => doc.data());
    return res.json({ success: true, count: posts.length, posts });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch community posts' });
  }
});

/**
 * POST /api/community/posts
 */
router.post('/posts', async (req, res) => {
  try {
    const { title, content, category, authorAlias } = req.body;
    if (!title || !content) {
      return res.status(400).json({ success: false, message: 'Title and content are required.' });
    }

    const { sanitizedText: cleanTitle, hasMaskedPhone: maskedPhoneInTitle } = sanitizeContent(title);
    const { sanitizedText: cleanContent, hasMaskedPhone: maskedPhoneInContent } = sanitizeContent(content);

    const newPost = {
      id: `post-${Date.now()}`,
      authorAlias: authorAlias || 'FleetOwnerIndia',
      category: category || 'general',
      title: cleanTitle,
      content: cleanContent,
      likesCount: 0,
      commentsCount: 0,
      createdAt: new Date().toISOString(),
      hasMaskedPhone: maskedPhoneInTitle || maskedPhoneInContent,
      likedByMe: false
    };

    await db.collection('community_posts').doc(newPost.id).set(newPost);

    return res.status(201).json({
      success: true,
      message: newPost.hasMaskedPhone 
        ? 'Post published with phone numbers safely masked for privacy.' 
        : 'Post published anonymously to community feed.',
      post: newPost
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to create community post' });
  }
});

/**
 * POST /api/community/posts/:id/comments
 */
router.post('/posts/:id/comments', async (req, res) => {
  try {
    const { id } = req.params;
    const { content, authorAlias } = req.body;
    if (!content) {
      return res.status(400).json({ success: false, message: 'Comment content is required.' });
    }

    const { sanitizedText: cleanContent, hasMaskedPhone } = sanitizeContent(content);

    const newComment = {
      id: `cmt-${Date.now()}`,
      postId: id,
      authorAlias: authorAlias || 'FellowOwner',
      content: cleanContent,
      createdAt: new Date().toISOString(),
      hasMaskedPhone
    };

    return res.status(201).json({
      success: true,
      message: 'Comment posted successfully.',
      comment: newComment
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to add comment' });
  }
});

module.exports = router;
