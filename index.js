import express from "express";
import mongoose, { connect } from "mongoose";
import cors from "cors";
import User from "./models/users.model.js";
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// connect mongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/users-demo")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

//   get All users
app.get("/api/users", async (req, res) => {
  const users = await User.find();
  res.json({ data: users });
});

app.listen(5000, () => {
  console.log(`Server running on port 5000 ✅`);
});
