const mongoose = require("mongoose");

const connectDB = async (url) => {
  try {
    await mongoose.connect(url);
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.log(`Error in connecting to DB: ${error.message}`);
  }
};
module.exports = connectDB;
