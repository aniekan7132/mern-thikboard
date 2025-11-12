import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MONGODB CONNECTED SUCESSFULLY");
  } catch (error) {
    console.error("Error connecting to MONGODB", error);
    process.exit(1); // 1 means exit with failure, 0 means success
  }
};

//ld4OAi0plBqtXRm3 - mongodb password
//saniekan32_db_user - mongodb username
// mongodb+srv://saniekan32_db_user:ld4OAi0plBqtXRm3@cluster0.plfptfp.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
// notes_db - your data base name will be put just before the ? in mongodb string
