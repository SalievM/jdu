const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: {
    ja: String,
    uz: String,
    ru: String
  },
  description: {
    ja: String,
    uz: String,
    ru: String
  },
  color: String,
  icon: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Category', categorySchema);
