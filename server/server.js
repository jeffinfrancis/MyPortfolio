//import express from "express";
//var express = require("express");
//var app = express();
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

import mongoose from "mongoose";
import app from "./express.js";
console.log("### CAMPUS API SERVER.JS LOADED ###");
import router from "./assets-router.js";
//const assetsRouter = require("./server/assets-router");
//import contactRoutes from "./routes/contact.routes.js";
import contactRoutes from './routes/contactRoutes.js';
//import projectRoutes from "/routes/project.routes.js";
import projectRoutes from './routes/projectRoutes.js';
//import qualificationRoutes from "./routes/qualification.routes.js";
import qualificationRoutes from './routes/qualificationRoutes.js';
//import authRoutes from "./routes/auth.routes.js";
import authRoutes from './routes/authRoutes.js';
import { validateJwtConfiguration } from "./middleware/authenticate.js";
//import userRoutes from "./routes/user.routes.js";
import userRoutes from './routes/userRoutes.js';
import ensureAdmin from './utils/ensureAdmin.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, ".env") });
validateJwtConfiguration();

app.use("/src", router);
// app.use("/api/contacts", contactRoutes);
app.use('/api/contacts', contactRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/qualifications", qualificationRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/", (req, res) => {
  console.log("### WELCOME ROUTE HIT ###", req.method, req.originalUrl);

  res.status(404).json({
    message: "Welcome route should not handle API requests",
    path: req.originalUrl
  });
});

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to MongoDB database: Portfolio"))
  .catch((err) => console.error("MongoDB connection error:", err.message));
  await ensureAdmin();
app.listen(process.env.PORT || 3000, () => {
  console.log("Server is running on port " + (process.env.PORT || 3000));
});
//module.exports = app;
export default app;
