const UserRepository = require("../models/UserRepository");
const jwt = require("jsonwebtoken");
const { validateRegister, validateLogin } = require("../middleware/validation");

// Gerar JWT
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// Registro
const register = async (req, res) => {
  try {
    const { error, value } = validateRegister(req.body);

    if (error) {
      const messages = error.details.map((detail) => detail.message);
      return res.status(400).json({
        success: false,
        message: "Erro na validação",
        errors: messages,
      });
    }

    const { username, display_name, email, age, password } = value;

    // Verificar se o usuário já existe
    const existingEmailUser = await UserRepository.findByEmail(email);
    const existingUsernameUser = await UserRepository.findByUsername(username);

    if (existingEmailUser) {
      return res.status(409).json({
        success: false,
        message: "Email já está cadastrado",
      });
    }

    if (existingUsernameUser) {
      return res.status(409).json({
        success: false,
        message: "Username já está cadastrado",
      });
    }

    // Criar novo usuário
    const newUser = await UserRepository.create({
      username,
      display_name,
      email,
      age,
      password,
      profile_info: {
        bio: "",
        avatar: null,
        preferences: {},
      },
    });

    // Gerar token
    const token = generateToken(newUser._id.toString());

    // Sanitizar usuário (remover senha)
    const sanitizedUser = UserRepository.sanitizeUser(newUser);

    // Retornar sucesso
    return res.status(201).json({
      success: true,
      message: "Usuário registrado com sucesso!",
      data: {
        user: {
          id: sanitizedUser._id,
          username: sanitizedUser.username,
          display_name: sanitizedUser.display_name,
          email: sanitizedUser.email,
          age: sanitizedUser.age,
          profile_info: sanitizedUser.profile_info,
        },
        token,
      },
    });
  } catch (error) {
    console.error("Erro no registro:", error);
    return res.status(500).json({
      success: false,
      message: "Erro ao registrar usuário",
      error: error.message,
    });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { error, value } = validateLogin(req.body);

    if (error) {
      const messages = error.details.map((detail) => detail.message);
      return res.status(400).json({
        success: false,
        message: "Erro na validação",
        errors: messages,
      });
    }

    const { email, password } = value;

    // Buscar usuário por email
    const user = await UserRepository.findByEmail(email);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Email ou senha incorretos",
      });
    }

    // Comparar senhas
    const isPasswordValid = await UserRepository.comparePassword(
      user.password,
      password,
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Email ou senha incorretos",
      });
    }

    // Gerar token
    const token = generateToken(user._id.toString());

    // Sanitizar usuário (remover senha)
    const sanitizedUser = UserRepository.sanitizeUser(user);

    // Retornar sucesso
    return res.status(200).json({
      success: true,
      message: "Login realizado com sucesso!",
      data: {
        user: {
          id: sanitizedUser._id,
          username: sanitizedUser.username,
          display_name: sanitizedUser.display_name,
          email: sanitizedUser.email,
          age: sanitizedUser.age,
          profile_info: sanitizedUser.profile_info,
        },
        token,
      },
    });
  } catch (error) {
    console.error("Erro no login:", error);
    return res.status(500).json({
      success: false,
      message: "Erro ao fazer login",
      error: error.message,
    });
  }
};

// Buscar usuário atual (protegido)
const getCurrentUser = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { ObjectId } = require("mongodb");

    const user = await UserRepository.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Usuário não encontrado",
      });
    }

    // Sanitizar usuário (remover senha)
    const sanitizedUser = UserRepository.sanitizeUser(user);

    return res.status(200).json({
      success: true,
      data: {
        user: {
          id: sanitizedUser._id,
          username: sanitizedUser.username,
          display_name: sanitizedUser.display_name,
          email: sanitizedUser.email,
          age: sanitizedUser.age,
          profile_info: sanitizedUser.profile_info,
        },
      },
    });
  } catch (error) {
    console.error("Erro ao buscar usuário:", error);
    return res.status(500).json({
      success: false,
      message: "Erro ao buscar usuário",
      error: error.message,
    });
  }
};

// Obter perfil do usuário atual, incluindo seus posts
const getProfile = async (req, res) => {
  try {
    const currentUserId = req.user.userId;
    const { getDB } = require("../config/db");
    const { ObjectId } = require("mongodb");
    const db = getDB();

    const user = await UserRepository.findById(currentUserId);
    if (!user) {
      return res.status(404).json({ success: false, message: "Usuário não encontrado" });
    }

    const sanitizedUser = UserRepository.sanitizeUser(user);

    const posts = await db
      .collection("posts")
      .find({ author_id: new ObjectId(currentUserId) })
      .sort({ created_at: -1 })
      .toArray();

    return res.status(200).json({
      success: true,
      data: {
        user: {
          id: sanitizedUser._id.toString(),
          username: sanitizedUser.username,
          display_name: sanitizedUser.display_name,
          email: sanitizedUser.email,
          age: sanitizedUser.age,
          profile_info: sanitizedUser.profile_info || { bio: "", avatar: null }
        },
        posts: posts,
        postsCount: posts.length
      }
    });
  } catch (error) {
    console.error("Erro ao obter perfil:", error);
    return res.status(500).json({ success: false, message: "Erro ao obter perfil" });
  }
};

const getContacts = async (req, res) => {
  try {
    const currentUserId = req.user.userId;
    const contacts = await UserRepository.getUserContacts(currentUserId);
    return res.status(200).json({ success: true, data: contacts });
  } catch (error) {
    console.error("Erro ao listar contatos:", error);
    return res.status(500).json({ success: false, message: "Erro ao obter contatos" });
  }
};

// Buscar usuários por texto
const searchUsers = async (req, res) => {
  try {
    const currentUserId = req.user.userId;
    const { q } = req.query;

    if (!q) return res.status(200).json({ success: true, data: [] });

    const users = await UserRepository.searchUsers(q, currentUserId);
    return res.status(200).json({ success: true, data: users });
  } catch (error) {
    console.error("Erro na busca:", error);
    return res.status(500).json({ success: false, message: "Erro ao buscar usuários" });
  }
};

// Obter histórico de mensagens com um usuário específico
const getMessages = async (req, res) => {
  try {
    const currentUserId = req.user.userId;
    const { receiverId } = req.params;

    if (!receiverId) {
      return res.status(400).json({ success: false, message: "Parâmetro receiverId ausente" });
    }

    const { getDB } = require("../config/db");
    const { ObjectId } = require("mongodb");
    const db = getDB();

    const messages = await db
      .collection("messages")
      .find({
        $or: [
          { sender_id: new ObjectId(currentUserId), receiver_id: new ObjectId(receiverId) },
          { sender_id: new ObjectId(receiverId), receiver_id: new ObjectId(currentUserId) }
        ]
      })
      .sort({ created_at: 1 })
      .toArray();

    const formattedMessages = messages.map(msg => ({
      _id: msg._id,
      senderId: msg.sender_id,
      receiverId: msg.receiver_id,
      content: msg.content,
      createdAt: msg.created_at
    }));

    return res.status(200).json({ success: true, data: formattedMessages });
  } catch (error) {
    console.error("Erro ao buscar mensagens:", error);
    return res.status(500).json({ success: false, message: "Erro ao buscar mensagens" });
  }
};

// Enviar uma nova mensagem e disparar via Socket.io
const sendMessage = async (req, res) => {
  try {
    const currentUserId = req.user.userId;
    const { receiverId, content } = req.body;

    if (!receiverId || !content) {
      return res.status(400).json({ success: false, message: "Campos obrigatórios ausentes" });
    }

    const { getDB } = require("../config/db");
    const { ObjectId } = require("mongodb");
    const db = getDB();

    const newMessage = {
      sender_id: new ObjectId(currentUserId),
      receiver_id: new ObjectId(receiverId),
      content,
      created_at: new Date()
    };

    const result = await db.collection("messages").insertOne(newMessage);
    newMessage._id = result.insertedId;

    const formattedMessage = {
      _id: newMessage._id,
      senderId: newMessage.sender_id,
      receiverId: newMessage.receiver_id,
      content: newMessage.content,
      createdAt: newMessage.created_at
    };

    if (global.io) {
      global.io.to(receiverId).emit("newMessage", formattedMessage);
    }

    return res.status(201).json({ success: true, data: formattedMessage });
  } catch (error) {
    console.error("Erro ao enviar mensagem:", error);
    return res.status(500).json({ success: false, message: "Erro ao enviar mensagem" });
  }
};

module.exports = {
  register,
  login,
  getProfile,
  getCurrentUser,
  searchUsers,
  getContacts,
  getMessages,
  sendMessage
};