const express = require('express');
const router = express.Router();
const {
  getJobs,
  getJob,
  getCompanies,
  getCompany,
} = require('../controllers/publicController');

// Public job routes
router.get('/jobs', getJobs);
router.get('/jobs/:id', getJob);

// Public company routes
router.get('/companies', getCompanies);
router.get('/companies/:id', getCompany);

module.exports = router;
