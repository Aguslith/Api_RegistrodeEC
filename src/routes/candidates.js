const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  searchJobs,
  getJob,
  applyToJob,
  getApplications,
  exploreCompanies,
} = require('../controllers/candidateController');
const { requireAuth, requireRole } = require('../middleware/auth');

// All candidate routes require authentication and candidate role
router.use(requireAuth);
router.use(requireRole('candidate'));

// Profile routes
router.get('/profile', getProfile);
router.put('/profile', updateProfile);

// Job routes
router.get('/jobs', searchJobs);
router.get('/jobs/:id', getJob);
router.post('/applications', applyToJob);
router.get('/applications', getApplications);

// Company routes
router.get('/companies', exploreCompanies);

module.exports = router;
