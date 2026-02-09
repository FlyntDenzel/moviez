import express from "express";
import movieRouter from "./routes/movieRoutes.js";
import { config } from "dotenv";
// import { connectDB, disconnectDB } from "./config/db.js";
// const express = require('express')
// const {config} = require('dotenv')
// const {connectDB, disconnectDB} = require('./config/db.js')


const app = express();
const PORT = 5000;
config();
// connectDB()

//API routes
app.use("/movies", movieRouter);

app.listen(PORT, (req, res) => {
  console.log(`server running on port ${PORT}`);
});
