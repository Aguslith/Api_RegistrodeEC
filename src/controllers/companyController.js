const Company = require('../models/Company');
const Job = require('../models/Job');
const Application = require('../models/Application');
const Candidate = require('../models/Candidate');

// Get company profile
const getProfile = async (req, res) => {
  try {
    const company = await Company.findOne({ userId: req.user.id });
    if (!company) {
      return res.status(404).json({ message: 'Company profile not found.' });
    }

    res.json(company);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Update company profile
const updateProfile = async (req, res) => {
  try {
    const updates = req.body;
    const company = await Company.findOneAndUpdate(
      { userId: req.user.id },
      updates,
      { new: true, runValidators: true }
    );

    if (!company) {
      return res.status(404).json({ message: 'Company profile not found.' });
    }

    res.json(company);
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Create job
const createJob = async (req, res) => {
  try {
    const company = await Company.findOne({ userId: req.user.id });
    if (!company) {
      return res.status(404).json({ message: 'Company profile not found.' });
    }

    const jobData = { ...req.body, companyId: company._id };
    const job = new Job(jobData);
    await job.save();

    res.status(201).json(job);
  } catch (error) {
    console.error('Create job error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Get company's jobs
const getJobs = async (req, res) => {
  try {
    const company = await Company.findOne({ userId: req.user.id });
    if (!company) {
      return res.status(404).json({ message: 'Company profile not found.' });
    }

    const jobs = await Job.find({ companyId: company._id }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    console.error('Get jobs error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Update job
const updateJob = async (req, res) => {
  try {
    const company = await Company.findOne({ userId: req.user.id });
    if (!company) {
      return res.status(404).json({ message: 'Company profile not found.' });
    }

    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, companyId: company._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!job) {
      return res.status(404).json({ message: 'Job not found.' });
    }

    res.json(job);
  } catch (error) {
    console.error('Update job error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Get applications for company's jobs
const getApplications = async (req, res) => {
  try {
    const company = await Company.findOne({ userId: req.user.id });
    if (!company) {
      return res.status(404).json({ message: 'Company profile not found.' });
    }

    // Find all jobs by this company
    const jobs = await Job.find({ companyId: company._id }).select('_id');
    const jobIds = jobs.map(job => job._id);

    const applications = await Application.find({ jobId: { $in: jobIds } })
      .populate({
        path: 'jobId',
        select: 'title',
      })
      .populate({
        path: 'candidateId',
        select: 'personalInfo.firstName personalInfo.lastName personalInfo.email',
        populate: {
          path: 'userId',
          select: 'email',
        },
      })
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (error) {
    console.error('Get applications error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Update application status
const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['applied', 'reviewed', 'interview', 'rejected', 'accepted'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status.' });
    }

    const company = await Company.findOne({ userId: req.user.id });
    if (!company) {
      return res.status(404).json({ message: 'Company profile not found.' });
    }

    // Find all jobs by this company
    const jobs = await Job.find({ companyId: company._id }).select('_id');
    const jobIds = jobs.map(job => job._id);

    const application = await Application.findOneAndUpdate(
      { _id: req.params.id, jobId: { $in: jobIds } },
      { status },
      { new: true }
    );

    if (!application) {
      return res.status(404).json({ message: 'Application not found.' });
    }

    res.json(application);
  } catch (error) {
    console.error('Update application status error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Search candidates (for companies)
const searchCandidates = async (req, res) => {
  try {
    const { skills, experience, location, page = 1, limit = 10 } = req.query;

    const query = {};

    if (skills) {
      const skillsArray = skills.split(',').map(s => s.trim());
      query.skills = { $in: skillsArray };
    }

    if (location) {
      query['personalInfo.location'] = new RegExp(location, 'i');
    }

    // Note: Experience matching would require more complex logic
    // For now, we'll skip experience filtering in this basic implementation

    const candidates = await Candidate.find(query)
      .select('personalInfo experience skills languages')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Candidate.countDocuments(query);

    res.json({
      candidates,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Search candidates error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  createJob,
  getJobs,
  updateJob,
  getApplications,
  updateApplicationStatus,
  searchCandidates,
};
