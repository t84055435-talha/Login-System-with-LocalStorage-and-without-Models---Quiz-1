import express from 'express';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// This route requires valid JWT token
router.get('/data', protect, async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: 'Welcome to dashboard',
      user: req.user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

export default router;