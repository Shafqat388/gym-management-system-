const mongoose = require("mongoose");

const connectDB = async () => {
  const uris = [process.env.MONGO_URI, "mongodb://127.0.0.1:27017/gym_management"].filter(Boolean);
  const attempted = [];

  for (const mongoUri of uris) {
    try {
      const conn = await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 5000,
      });
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return conn;
    } catch (error) {
      attempted.push(`${mongoUri} (${error.message})`);
      console.warn(`Unable to connect to MongoDB at ${mongoUri}: ${error.message}`);
    }
  }

  throw new Error(`Unable to connect to MongoDB. Tried: ${attempted.join(" | ")}`);
};

module.exports = connectDB;
