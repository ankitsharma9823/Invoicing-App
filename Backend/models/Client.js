const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true
  },
  phone:{
    type:String,
    required:true,
  },
  address:{
    type:String,
    required:true,
  },
  businessName: { type: String }
}, { 
  timestamps: true
});

const User = mongoose.model('Client', clientSchema);
module.exports = User;