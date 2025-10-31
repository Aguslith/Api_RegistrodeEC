const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
  id: {
    type: String,
    default: () => new mongoose.Types.ObjectId().toString(),
  },
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: String,
  startDate: Date,
  endDate: Date,
  current: { type: Boolean, default: false },
  description: String,
});

const educationSchema = new mongoose.Schema({
  id: {
    type: String,
    default: () => new mongoose.Types.ObjectId().toString(),
  },
  institution: { type: String, required: true },
  degree: String,
  field: String,
  startDate: Date,
  endDate: Date,
  current: { type: Boolean, default: false },
});

const languageSchema = new mongoose.Schema({
  language: { type: String, required: true },
  proficiency: {
    type: String,
    enum: ['basic', 'intermediate', 'advanced', 'native'],
    required: true,
  },
});

const candidateSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  personalInfo: {
    firstName: String,
    lastName: String,
    headline: String,
    location: String,
    phone: String,
    profilePhoto: String,
    about: String,
  },
  experience: [experienceSchema],
  education: [educationSchema],
  skills: [String],
  languages: [languageSchema],
  socialLinks: {
    linkedin: String,
    github: String,
    portfolio: String,
  },
}, {
  timestamps: true,
});

// Create text index for search
candidateSchema.index({
  'personalInfo.firstName': 'text',
  'personalInfo.lastName': 'text',
  'personalInfo.headline': 'text',
  'personalInfo.location': 'text',
  'personalInfo.about': 'text',
  skills: 'text',
});

module.exports = mongoose.model('Candidate', candidateSchema);
