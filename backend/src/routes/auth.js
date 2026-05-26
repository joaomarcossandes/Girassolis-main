const express = require("express");
const router = express.Router();
const {
  register,
  login,
  getProfile,
  getCurrentUser,
  searchUsers,
  getContacts,
  getMessages,
  sendMessage,
} = require("../controllers/authController");
const { verifyToken } = require("../middleware/auth");

// Rota de registro
router.post("/register", register);

// Rota de login
router.post("/login", login);

// Rota para obter usuário atual (protegida)
router.get("/me", verifyToken, getCurrentUser);

// Rota de perfil (protegida)
router.get("/profile", verifyToken, getProfile);

// Rotas para alimentar a tela de Contatos (ambas protegidas por Token)
router.get("/search", verifyToken, searchUsers);
router.get("/contacts", verifyToken, getContacts);

// Novas rotas para o chat da aplicação (protegidas por Token)
router.get("/messages/:receiverId", verifyToken, getMessages);
router.post("/messages", verifyToken, sendMessage);

module.exports = router;