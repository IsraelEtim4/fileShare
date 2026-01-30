import mongoose from "mongoose";

const connectDB = () => {
  const URL = "mongodb+srv://israeletim4:23132019@cluster0.xiyqnrh.mongodb.net/";

  mongoose.connect(URL).then(() => {
    console.log("Database Connected!!!");
  }).catch((err) => {
    console.log("Error while connecting to database", err);
  })
}

export default connectDB;