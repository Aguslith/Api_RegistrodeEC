const Candidate = require('../models/Candidate');
const Job = require('../models/Job');
const Application = require('../models/Application');
const User = require('../models/User');

// Get candidate profile
const getProfile = async (req, res) => {
  try {
    const candidate = await Candidate.findOne({ userId: req.user.id });
    if (!candidate) {
      return res.status(404).json({ message: 'Candidate profile not found.' });
    }

    res.json(candidate);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Update candidate profile
const updateProfile = async (req, res) => {
  try {
    const updates = req.body;
    const candidate = await Candidate.findOneAndUpdate(
      { userId: req.user.id },
      updates,
      { new: true, runValidators: true }
    );

    if (!candidate) {
      return res.status(404).json({ message: 'Candidate profile not found.' });
    }

    res.json(candidate);
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Search jobs
const searchJobs = async (req, res) => {
  try {
    const {
      search,
      location,
      remote,
      jobType,
      experienceLevel,
      salaryMin,
      salaryMax,
      category,
      skills,
      page = 1,
      limit = 10,
    } = req.query;

    const query = { status: 'active' };

    // Text search
    if (search) {
      query.$text = { $search: search };
    }

    // Filters
    if (location) query.location = new RegExp(location, 'i');
    if (remote !== undefined) query.remote = remote === 'true';
    if (jobType) query.jobType = jobType;
    if (experienceLevel) query.experienceLevel = experienceLevel;
    if (category) query.category = new RegExp(category, 'i');
    if (skills) {
      const skillsArray = skills.split(',').map(s => s.trim());
      query.skillsRequired = { $in: skillsArray };
    }

    // Salary range
    if (salaryMin || salaryMax) {
      query['salaryRange.min'] = {};
      if (salaryMin) query['salaryRange.min'].$gte = parseInt(salaryMin);
      if (salaryMax) query['salaryRange.min'].$lte = parseInt(salaryMax);
    }

    const jobs = await Job.find(query)
      .populate('companyId', 'companyInfo.name companyInfo.logo companyInfo.location')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Job.countDocuments(query);

    res.json({
      jobs,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Search jobs error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Get job details
const getJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('companyId', 'companyInfo contactInfo socialMedia');

    if (!job) {
      return res.status(404).json({ message: 'Job not found.' });
    }

    res.json(job);
  } catch (error) {
    console.error('Get job error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Apply to job
const applyToJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { coverLetter, resume } = req.body;

    // Check if job exists and is active
    const job = await Job.findById(jobId);
    if (!job || job.status !== 'active') {
      return res.status(404).json({ message: 'Job not found or not active.' });
    }

    // Check if candidate profile exists
    const candidate = await Candidate.findOne({ userId: req.user.id });
    if (!candidate) {
      return res.status(404).json({ message: 'Candidate profile not found.' });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      jobId,
      candidateId: candidate._id,
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'Already applied to this job.' });
    }

    // Create application
    const application = new Application({
      jobId,
      candidateId: candidate._id,
      coverLetter,
      resume,
    });

    await application.save();

    res.status(201).json({
      message: 'Application submitted successfully.',
      application,
    });
  } catch (error) {
    console.error('Apply to job error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Get candidate applications
const getApplications = async (req, res) => {
  try {
    const candidate = await Candidate.findOne({ userId: req.user.id });
    if (!candidate) {
      return res.status(404).json({ message: 'Candidate profile not found.' });
    }

    const applications = await Application.find({ candidateId: candidate._id })
      .populate({
        path: 'jobId',
        select: 'title companyId location jobType',
        populate: {
          path: 'companyId',
          select: 'companyInfo.name companyInfo.logo',
        },
      })
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (error) {
    console.error('Get applications error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Explore companies
const exploreCompanies = async (req, res) => {
  try {
    const { search, industry, location, page = 1, limit = 10 } = req.query;

    const query = {};

    if (search) {
      query.$text = { $search: search };
    }

    if (industry) query['companyInfo.industry'] = new RegExp(industry, 'i');
    if (location) query['companyInfo.location'] = new RegExp(location, 'i');

    const companies = await Company.find(query)
      .select('companyInfo contactInfo socialMedia')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Company.countDocuments(query);

    res.json({
      companies,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Explore companies error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  searchJobs,
  getJob,
  applyToJob,
  getApplications,
  exploreCompanies,
};
