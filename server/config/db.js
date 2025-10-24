import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // Listen for successful connection
    mongoose.connection.on("connected", () => {
      console.log("✅ MongoDB connected successfully");
    });

    let mongodbURI = process.env.MONGODB_URI;
    const projectName = "resume-builder";

    if (!mongodbURI) {
      throw new Error("MONGODB_URI is not defined in .env");
    }

    // If you want to use local MongoDB explicitly
    if (mongodbURI === "local") {
      mongodbURI = `mongodb://127.0.0.1:27017/${projectName}`;
    }

    // Connect to MongoDB (Atlas or local)
    await mongoose.connect(mongodbURI, {
      dbName: projectName, // ✅ important for Atlas if URI doesn't include DB
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`🚀 Connected to MongoDB: ${mongodbURI}`);
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1);
  }
};

export default connectDB;
