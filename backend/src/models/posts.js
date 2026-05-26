const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  author_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  author_name: { type: String, required: true },
  content_type: {
    type: String,
    enum: ["image", "text", "video"],
    default: "text",
  },
  text_content: { type: String },
  media_url: { type: String },
  created_at: { type: Date, default: Date.now },
  stats: {
    likes: { type: Number, default: 0 },
    comments: { type: Number, default: 0 },
  },
  liked_by: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  comments_list: [
    {
      author_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      author_name: { type: String },
      text: { type: String, required: true },
      created_at: { type: Date, default: Date.now },
    },
  ],
});

module.exports = mongoose.model("Post", postSchema);
