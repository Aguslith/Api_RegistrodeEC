const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  id: {
    type: String,
    default: () => new mongoose.Types.ObjectId().toString(),
  },
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true,
  },
  candidateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Candidate',
    required: true,
  },
  coverLetter: String,
  resume: String,
  status: {
    type: String,
    enum: ['applied', 'reviewed', 'interview', 'rejected', 'accepted'],
    default: 'applied',
  },
  appliedAt: {
    type: Date,
    default: Date.now,
  },
  notes: String, // For company notes
}, {
  timestamps: true,
});

// Compound index to prevent duplicate applications
applicationSchema.index({ jobId: 1, candidateId: 1 }, { unique: true });

module.exports = mongoose.model('Application', applicationSchema);
