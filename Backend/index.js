import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import bookRoute from "./route/book.route.js";
import  userRoute from "./route/user.route.js";

dotenv.config();

const app = express();
//Enavles us to run the backend and frontend to run on differnent ports
app.use(cors());
app.use(express.json(
    
))

const PORT = process.env.PORT || 4000;
const URI = process.env.MongoDBURI;
const connectDB = async () => {
  try {
    await mongoose.connect(URI);
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

connectDB();

//Defining routes
app.use("/book",bookRoute);
app.use("/user",userRoute);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
