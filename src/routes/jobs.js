const express = require('express');
const router = express.Router();

// Placeholder routes for jobs
router.get('/', (req, res) => {
  res.json({ message: 'Jobs endpoint - to be implemented' });
});

router.post('/', (req, res) => {
  res.json({ message: 'Create job endpoint - to be implemented' });
});

module.exports = router;
