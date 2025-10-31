const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  companyInfo: {
    name: { type: String, required: true },
    description: String,
    industry: String,
    size: {
      type: String,
      enum: ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'],
    },
    website: String,
    logo: String,
    location: String,
  },
  contactInfo: {
    contactPerson: String,
    phone: String,
    address: String,
  },
  socialMedia: {
    linkedin: String,
    twitter: String,
  },
}, {
  timestamps: true,
});

// Create text index for search
companySchema.index({
  'companyInfo.name': 'text',
  'companyInfo.description': 'text',
  'companyInfo.industry': 'text',
  'companyInfo.location': 'text',
});

module.exports = mongoose.model('Company', companySchema);
