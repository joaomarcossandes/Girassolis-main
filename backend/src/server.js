require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { Server } = require("socket.io");
const { connectDB, closeDB } = require("./config/db");
const authRoutes = require("./routes/auth");
const postRoutes = require("./routes/posts");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Conectar ao MongoDB e iniciar servidor
async function startServer() {
  try {
    // Conectar ao banco de dados
    await connectDB();

    // Rotas
    app.use("/api/auth", authRoutes);
    app.use("/api/posts", postRoutes);

    // Rota de teste
    app.get("/api/health", (req, res) => {
      res.status(200).json({
        success: true,
        message: "Servidor está funcionando!",
      });
    });

    // Middleware de erro 404
    app.use((req, res) => {
      res.status(404).json({
        success: false,
        message: "Rota não encontrada",
      });
    });

    // Iniciar servidor
    const server = app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    });

    // Acopla o Socket.io diretamente ao Express iniciado
    const io = new Server(server, {
      cors: {
        origin: "*",
        methods: ["GET", "POST"],
      },
    });

    global.io = io;

    io.on("connection", (socket) => {
      socket.on("join", (userId) => {
        socket.join(userId);
      });
    });

    // Graceful shutdown
    process.on("SIGINT", async () => {
      console.log("\n⛔ Encerrando servidor...");
      await closeDB();
      process.exit(0);
    });
  } catch (error) {
    console.error("❌ Erro ao iniciar servidor:", error);
    process.exit(1);
  }
}

startServer();
