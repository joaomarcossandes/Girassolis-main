const MessageRepository = require("../models/MessageRepository");

const getMessages = async (req, res) => {
    try {
        const currentUserId = req.user.userId;
        const { receiverId } = req.params;

        if (!receiverId) {
            return res.status(400).json({ success: false, message: "Parâmetro receiverId ausente" });
        }

        const messages = await MessageRepository.getChatHistory(currentUserId, receiverId);
        return res.status(200).json({ success: true, data: messages });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "Erro ao buscar mensagens" });
    }
};

const sendMessage = async (req, res) => {
    try {
        const currentUserId = req.user.userId;
        const { receiverId, content } = req.body;

        if (!receiverId || !content) {
            return res.status(400).json({ success: false, message: "Campos obrigatórios ausentes" });
        }

        const newMessage = await MessageRepository.create({
            senderId: currentUserId,
            receiverId,
            content,
        });

        return res.status(201).json({ success: true, data: newMessage });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "Erro ao enviar mensagem" });
    }
};

module.exports = {
    getMessages,
    sendMessage
};