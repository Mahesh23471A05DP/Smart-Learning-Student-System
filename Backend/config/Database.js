const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

const remoteUri = process.env.MONGO_URI?.trim();
const localUri = "mongodb://127.0.0.1:27017/smartlearning";
const connectOptions = {
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS: 5000,
};

const connectDB = async () => {
  const attempts = [];

  if (remoteUri && typeof remoteUri === "string") {
    const hostMatch = remoteUri.match(/@([^/]+)\//);
    const host = hostMatch ? hostMatch[1] : "<unknown host>";
    console.log(`Attempting MongoDB connection to host: ${host}`);
    attempts.push({ name: "Atlas", uri: remoteUri });
  }

  attempts.push({ name: "Local", uri: localUri });

  for (const attempt of attempts) {
    try {
      await mongoose.connect(attempt.uri, connectOptions);
      console.log(`✅ ${attempt.name} MongoDB Connected`);
      return true;
    } catch (error) {
      console.error(`❌ ${attempt.name} MongoDB connection failed:`, error.message || error);
    }
  }

  try {
    const memoryServer = await MongoMemoryServer.create();
    const memoryUri = memoryServer.getUri();
    await mongoose.connect(memoryUri, connectOptions);
    console.log("✅ In-memory MongoDB Connected");
    console.log("ℹ️ Backend is using an in-memory MongoDB instance for temporary storage.");
    return true;
  } catch (memoryError) {
    console.error("❌ In-memory MongoDB connection failed:", memoryError.message || memoryError);
  }

  console.warn(
    "⚠ MongoDB connection unavailable. Server running without database.\n" +
      "To enable database: install local MongoDB or update MONGO_URI in Backend/.env with a valid Atlas connection string."
  );
  return false;
};

module.exports = connectDB;