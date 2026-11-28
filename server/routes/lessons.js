const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

/**
 * GET /api/lessons
 * List machinery care masterclasses
 */
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('lessons').get();
    const lessons = snapshot.docs.map(doc => doc.data());
    return res.json({ success: true, count: lessons.length, lessons });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch equipment lessons' });
  }
});

/**
 * POST /api/lessons/:id/quiz
 * Submit quiz answer and earn perk points
 */
router.post('/:id/quiz', async (req, res) => {
  try {
    const { id } = req.params;
    const { selectedAnswerIndex } = req.body;

    const lessonDoc = await db.collection('lessons').doc(id).get();
    if (!lessonDoc.exists) {
      return res.status(404).json({ success: false, message: 'Lesson not found' });
    }

    const lesson = lessonDoc.data();
    const isCorrect = selectedAnswerIndex === lesson.quiz.correctIndex;
    const pointsAwarded = isCorrect ? lesson.rewardPoints : 0;

    return res.json({
      success: true,
      isCorrect,
      explanation: lesson.quiz.explanation,
      pointsAwarded,
      message: isCorrect 
        ? `Correct answer! +${pointsAwarded} RIGR Perks Points awarded to your account.`
        : `Incorrect answer. Review explanation: ${lesson.quiz.explanation}`
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to evaluate quiz' });
  }
});

module.exports = router;
