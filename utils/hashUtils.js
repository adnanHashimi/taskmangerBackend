const bcrypt = require("bcryptjs");

exports.doHash = async (value, saltRounds) => {
  return await bcrypt.hash(value, saltRounds);
};

exports.doHashValidation = async (value, hashedValue) => {
  return await bcrypt.compare(value, hashedValue);
};
