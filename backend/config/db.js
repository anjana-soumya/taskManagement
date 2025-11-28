import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://Soumya:anjanasoumya@realestate.wh314iu.mongodb.net/?appName=Realestate"
    );
    console.log("MongoDB connected");
  } catch (error) {
    console.log("DB connection error:", error);
  }
};

export default connectDB;
