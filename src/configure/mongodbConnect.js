const mongoose = require('mongoose');


const connectDB = () => {
  const mongoUrl = "mongodb+srv://rajkumarprjpm_db_user:h0fmjEHZopSL5Pyg@nithish.usexort.mongodb.net/demo"
  mongoose.connect(mongoUrl)
  .then(() => {
    console.log('MongoDB connected successfully')
  }).catch((err) => {
    console.error('MongoDB connection error:', err)
  });
};

module.exports = connectDB;