const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');

// Rejects malformed ids early so the API returns 400 instead of a Mongoose CastError (500).
module.exports = function validateObjectId(req, _res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return next(new ApiError(400, 'Invalid issue id'));
  }
  next();
};
