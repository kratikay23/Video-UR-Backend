import { Video } from "../model/video.model.js";
import path from 'path';
import fs from 'fs'; 
export const addVideo = async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  const video = new Video({
    filename: req.file.filename,
    originalName: req.file.originalname,
    size : req.file.size
  });
  await video.save();

  res.json(video);
}

export const fetchVideo = async (req, res) => {
  const videos = await Video.find().sort({ uploadDate: -1 });
  res.json(videos);
}

export const deleteVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ error: "Video not found" });

    // Delete from uploads folder
    const filePath = path.join("uploads", video.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Delete from DB
    await Video.findByIdAndDelete(req.params.id);

    res.json({ message: "Video deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error deleting video" });
  }
}