const User = require('../models/User')
const isAdmin = (req, res, next) => {
  try {
    console.log(req.user)
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'You must have admin permissions.' });
    }   
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = isAdmin;