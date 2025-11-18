//const express = require("express")
import express from "express";
import dotenv from "dotenv";

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

import cors from "cors";
import path from "path";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5173;
const __dirname = path.resolve();

// middleware
app.use(cors());
app.use(express.json());
app.use(rateLimiter);

if (process.env.NODE_ENV !== "production") {
  app.use(
    cors({
      // origin: "http://localhost:3000",
      origin: "http://localhost:5173",
    })
  );
}

// if you want to specifically state your origin url
// app.use(cors({
//   origin: "http://localhost:3000"
// }))

app.use("/api/notes", notesRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server started on port:", PORT);
  });
});

// One of the most commonly used cases of a middleware is auth check
// Controls how often someone can do something on a website, for instance, refresh a page, try to login, or make a request to an api
// for API e.g only 100 request per user every 15 minutes
