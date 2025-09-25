import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import fs from "fs";
import Routes from "./route/video.route.js"
import bodyParser from "body-parser";
import dotenv from "dotenv"

dotenv.config()
const app = express();
app.use(cors());


// MongoDB connect
mongoose.connect(process.env.DB)
    .then(() => {
        app.use(bodyParser.json());
        app.use("/", Routes);

        app.use("/uploads", express.static("uploads"), Routes);

        app.listen(5000, () => {
            console.log("Server running on http://localhost:5000")
        });

    }).catch(err => {
        console.log("Failed to Connect Server", err)
    })

