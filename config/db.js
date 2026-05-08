const mongoose = require('mongoose');

const connectDB = async () => {
  await mongoose.connect('mongodb://localhost:27017/nyondoDB');
  console.log("MongoDB is connected!");
};

module.exports = connectDB;