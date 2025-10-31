const Job = require('../models/Job');
const Company = require('../models/Company');

// Get active jobs
const getJobs = async (req, res) => {
  try {
    const {
      search,
      location,
      remote,
      jobType,
      experienceLevel,
      category,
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
    console.error('Get jobs error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Get job details
const getJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, status: 'active' })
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

// Get companies
const getCompanies = async (req, res) => {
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
    console.error('Get companies error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Get company details
const getCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id)
      .select('companyInfo contactInfo socialMedia');

    if (!company) {
      return res.status(404).json({ message: 'Company not found.' });
    }

    // Get active jobs for this company
    const jobs = await Job.find({
      companyId: company._id,
      status: 'active',
    }).select('title location jobType experienceLevel createdAt');

    res.json({
      company,
      activeJobs: jobs,
    });
  } catch (error) {
    console.error('Get company error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = {
  getJobs,
  getJob,
  getCompanies,
  getCompany,
};
