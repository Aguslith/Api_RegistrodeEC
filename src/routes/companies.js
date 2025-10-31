const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  createJob,
  getJobs,
  updateJob,
  getApplications,
  updateApplicationStatus,
  searchCandidates,
} = require('../controllers/companyController');
const { requireAuth, requireRole } = require('../middleware/auth');

// All company routes require authentication and company role
router.use(requireAuth);
router.use(requireRole('company'));

// Profile routes
router.get('/profile', getProfile);
router.put('/profile', updateProfile);

// Job routes
router.post('/jobs', createJob);
router.get('/jobs', getJobs);
router.put('/jobs/:id', updateJob);

// Application routes
router.get('/applications', getApplications);
router.put('/applications/:id/status', updateApplicationStatus);

// Candidate search
router.get('/candidates', searchCandidates);

module.exports = router;
