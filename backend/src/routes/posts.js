const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/auth");
const {
  getFeed,
  createPost,
  likePost,
  commentPost,
} = require("../controllers/postController");

router.get("/feed", getFeed); // público
router.post("/", verifyToken, createPost); // 🔒 login obrigatório
router.post("/:id/like", verifyToken, likePost); // 🔒 login obrigatório
router.post("/:id/comment", verifyToken, commentPost); // 🔒 login obrigatório

module.exports = router;
