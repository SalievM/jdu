const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    ja: String,
    uz: String,
    ru: String
  },
  description: {
    ja: String,
    uz: String,
    ru: String
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  externalLink: String,
  imageUrl: String,
  mockupUrl: String,
  developers: [String],
  technologies: [String],
  status: {
    type: String,
    enum: ['completed', 'in-progress', 'planning'],
    default: 'completed'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Project', projectSchema);
