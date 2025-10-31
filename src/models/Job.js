const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  id: {
    type: String,
    default: () => new mongoose.Types.ObjectId().toString(),
  },
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  requirements: [String],
  responsibilities: [String],
  benefits: [String],
  jobType: {
    type: String,
    enum: ['full-time', 'part-time', 'contract', 'internship', 'freelance'],
    required: true,
  },
  location: String,
  remote: {
    type: Boolean,
    default: false,
  },
  salaryRange: {
    min: Number,
    max: Number,
    currency: {
      type: String,
      default: 'USD',
    },
  },
  experienceLevel: {
    type: String,
    enum: ['intern', 'junior', 'mid', 'senior', 'lead'],
    required: true,
  },
  category: String,
  skillsRequired: [String],
  status: {
    type: String,
    enum: ['active', 'paused', 'closed'],
    default: 'active',
  },
  applicationDeadline: Date,
}, {
  timestamps: true,
});

// Create text index for search
jobSchema.index({
  title: 'text',
  description: 'text',
  category: 'text',
  skillsRequired: 'text',
  location: 'text',
});

module.exports = mongoose.model('Job', jobSchema);
