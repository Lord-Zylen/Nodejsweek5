// models/userSchema.js
const mongoose = require('mongoose');

// Define the User schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    
  }
}, {
  timestamps: true
});

// Create and export the model
module.exports = mongoose.model('User', userSchema);
