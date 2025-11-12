//const express = require("express")
import express from "express";
import dotenv from "dotenv";

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());
app.use(rateLimiter);

// if you want to specifically state your origin url
// app.use(cors({
//   origin: "http://localhost:3000"
// }))

app.use("/api/notes", notesRoutes);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server started on port:", PORT);
  });
});

// One of the most commonly used cases of a middleware is auth check
// Controls how often someone can do something on a website, for instance, refresh a page, try to login, or make a request to an api
// for API e.g only 100 request per user every 15 minutes
