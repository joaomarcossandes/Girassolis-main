const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");

class MessageRepository {
    async getChatHistory(currentUserId, receiverId) {
        const db = getDB();
        return await db
            .collection("messages")
            .find({
                $or: [
                    { senderId: new ObjectId(currentUserId), receiverId: new ObjectId(receiverId) },
                    { senderId: new ObjectId(receiverId), receiverId: new ObjectId(currentUserId) }
                ]
            })
            .sort({ createdAt: 1 })
            .toArray();
    }

    async create(messageData) {
        const db = getDB();
        const newMessage = {
            senderId: new ObjectId(messageData.senderId),
            receiverId: new ObjectId(messageData.receiverId),
            content: messageData.content,
            createdAt: new Date()
        };
        const result = await db.collection("messages").insertOne(newMessage);
        newMessage._id = result.insertedId;
        return newMessage;
    }
}

module.exports = new MessageRepository();