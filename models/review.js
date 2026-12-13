const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({

  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },

  comment: {
    type: String,
    trim: true
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  station: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Station',
    required: true
  }

}, {
  timestamps: true
});

reviewSchema.index(
  { user: 1, station: 1 },
  { unique: true }
);

module.exports = mongoose.model('Review', reviewSchema);