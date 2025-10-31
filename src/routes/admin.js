const express = require('express');
const router = express.Router();
const {
  getDashboard,
  getUsers,
  updateUserStatus,
  getJobs,
  updateJobStatus,
  getCompanies,
  getAnalytics,
} = require('../controllers/adminController');
const { requireAuth, requireRole } = require('../middleware/auth');

// All admin routes require authentication and admin role
router.use(requireAuth);
router.use(requireRole('admin'));

// Dashboard
router.get('/dashboard', getDashboard);

// User management
router.get('/users', getUsers);
router.put('/users/:id/status', updateUserStatus);

// Job management
router.get('/jobs', getJobs);
router.put('/jobs/:id/status', updateJobStatus);

// Company management
router.get('/companies', getCompanies);

// Analytics
router.get('/analytics', getAnalytics);

module.exports = router;
