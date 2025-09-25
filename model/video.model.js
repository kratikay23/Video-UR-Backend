import mongoose from "mongoose";

const videoSchema = new mongoose.Schema({
    filename: String,
    originalName: String,
    size: Number,
    uploadDate: { type: Date, default: Date.now },
});
export const Video = mongoose.model("Video", videoSchema);

