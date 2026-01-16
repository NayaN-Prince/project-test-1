const dotenv = require('dotenv');
dotenv.config();

module.exports = {
  PORT: process.env.PORT || 5000,
  MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017/quickclean',
  JWT_SECRET: process.env.JWT_SECRET || 'secretKEY',
  NODE_ENV: process.env.NODE_ENV || 'development'
};
