const mongoose = require('mongoose');

const userrSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'name field can not be empty']
  },
  email: {
      type: String,
      unique: true,
      required: [true, 'A user must provide email to recieve notification about upcoming events'],
  },
});

const User = mongoose.model('User', userSchema);
module.exports = User;