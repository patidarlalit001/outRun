const User = require('./../models/userModel.js');

exports.checkBody = (req, res, next) => {
  if (!req.body.name || !req.body.email) {
    return res.status(400).json({
      status: 'fail',
      message:
        'Uh-Oh! Not a  valid user !! please  mention username and email, ThankYou!',
    });
  }
  next();
};



exports.getUser = (req, res) => {
  console.log(req.params);
  const email = (req.params.email);
  const user = User.find(el => el.email === email);
  res.status(200).json({
    status: 'success',
    data: {
      user
    }
  });
};

exports.registerUser = (req, res) => {
  res.status(201).json({
    status: 'success',
    data: {
        name: req.body.name,
        email: req.body.email
    },
  });
};


exports.deleteUser = (req, res) => {
  res.sendStatus(204).json({
    status: 'success',
    data: 'null',
  });
};
