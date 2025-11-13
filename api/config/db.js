const mongoose = require("mongoose");

let memoryServerInstance = null;
let usingMemoryServer = false;

const connectWithDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  mongoose.set("strictQuery", false);

  let databaseUrl = process.env.DB_URL;

  if (!databaseUrl) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("DB_URL environment variable is required in production.");
    }

    const { MongoMemoryServer } = require("mongodb-memory-server");
    memoryServerInstance = await MongoMemoryServer.create();
    databaseUrl = memoryServerInstance.getUri();
    usingMemoryServer = true;
    console.warn(
      "DB_URL is not defined. Falling back to an in-memory MongoDB instance for local development."
    );
  } else {
    usingMemoryServer = false;
  }

  try {
    await mongoose.connect(databaseUrl, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("DB connected successfully");
    return mongoose.connection;
  } catch (err) {
    console.error("DB connection failed");
    console.error(err);

    if (memoryServerInstance) {
      await memoryServerInstance.stop();
      memoryServerInstance = null;
      usingMemoryServer = false;
    }

    throw err;
  }
};

const disconnectFromDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }

  if (memoryServerInstance) {
    await memoryServerInstance.stop();
    memoryServerInstance = null;
  }

  usingMemoryServer = false;
};

const isUsingMemoryServer = () => usingMemoryServer;

module.exports = {
  connectWithDB,
  disconnectFromDB,
  isUsingMemoryServer,
};

