const mongoose = require('mongoose');

const fuelTypeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    enum: [
      'Premium',
      'Jayyid',
      'Diesel',
      'Super',
      'Kerosene',
      'Special'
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

module.exports = mongoose.model('FuelType', fuelTypeSchema);