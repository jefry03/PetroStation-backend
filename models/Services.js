const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    enum: [
      'ATM',
      'Repair Workshop',
      'Commercial Shops'
    ]
  },

  available: {
    type: Boolean,
    default: true
  },

  station: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Station',
    required: true
  }

}, {
  timestamps: true
});

module.exports = mongoose.model('Service', serviceSchema);