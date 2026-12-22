const mongoose = require('mongoose');

const stationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
},
  Governorate: {
    type: String,
    required: true
  },
  Street: {
    type: String,
    required: true
  },
  area: {
    type: String,
    required: true
  },

  block: {
    type: Number
  },

  latitude: {
    type: Number
  },

  longitude: {
    type: Number
  },

  openingHours: {
    type: String
  },

  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'admin'
  }

}, {
  timestamps: true
});

module.exports = mongoose.model('Station', stationSchema);