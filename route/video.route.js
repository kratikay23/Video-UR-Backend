import express from "express";
import multer from 'multer';
import path from 'path';
import { addVideo, deleteVideo, fetchVideo, } from "../controller/video.controller.js";


const route = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({
  storage,
});

route.post("/upload", upload.single("video"), addVideo);
route.get("/videos", fetchVideo);
route.delete("/videos/:id", deleteVideo);
export default route;