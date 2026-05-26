const bcrypt = require("bcryptjs");
const { getDB } = require("../config/db");

class UserRepository {
  async findByEmail(email) {
    const db = getDB();
    const user = await db.collection("users").findOne({ email });
    return user;
  }

  async findById(id) {
    const db = getDB();
    const { ObjectId } = require("mongodb");
    const user = await db
      .collection("users")
      .findOne({ _id: new ObjectId(id) });
    return user;
  }

  async findByUsername(username) {
    const db = getDB();
    const user = await db.collection("users").findOne({ username });
    return user;
  }

  async create(userData) {
    const db = getDB();

    // Hash da senha
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userData.password, salt);

    const newUser = {
      username: userData.username,
      display_name: userData.display_name,
      email: userData.email,
      age: userData.age,
      password: hashedPassword,
      profile_info: {
        bio: userData.profile_info?.bio || "",
        avatar: userData.profile_info?.avatar || null,
        preferences: userData.profile_info?.preferences || {},
      },
      created_at: new Date(),
      updated_at: new Date(),
    };

    const result = await db.collection("users").insertOne(newUser);
    newUser._id = result.insertedId;
    return newUser;
  }

  // Buscar usuários no banco para a barra de pesquisa (ignora o próprio usuário logado)
  async searchUsers(query, excludeUserId) {
    const db = getDB();
    const { ObjectId } = require("mongodb");

    return await db
      .collection("users")
      .find({
        _id: { $ne: new ObjectId(excludeUserId) },
        $or: [
          { username: { $regex: query, $options: "i" } },
          { display_name: { $regex: query, $options: "i" } }
        ]
      })
      .project({ password: 0 })
      .toArray();
  }

  // Listar os contatos com quem o usuário já possui alguma mensagem trocada
  async getUserContacts(userId) {
    const db = getDB();
    const { ObjectId } = require("mongodb");

    // Busca todas as mensagens enviadas ou recebidas por este usuário
    const messages = await db
      .collection("messages")
      .find({
        $or: [
          { sender_id: new ObjectId(userId) },
          { receiver_id: new ObjectId(userId) }
        ]
      })
      .sort({ created_at: -1 })
      .toArray();

    const contactIds = new Set();
    messages.forEach(msg => {
      if (msg.sender_id.toString() !== userId.toString()) contactIds.add(msg.sender_id.toString());
      if (msg.receiver_id.toString() !== userId.toString()) contactIds.add(msg.receiver_id.toString());
    });

    if (contactIds.size === 0) return [];

    // Busca os dados de perfil desses usuários únicos
    const objectIds = Array.from(contactIds).map(id => new ObjectId(id));
    return await db
      .collection("users")
      .find({ _id: { $in: objectIds } })
      .project({ password: 0 })
      .toArray();
  }

  async comparePassword(hashedPassword, passwordToCompare) {
    return await bcrypt.compare(passwordToCompare, hashedPassword);
  }

  // Remover senha antes de retornar
  sanitizeUser(user) {
    if (!user) return null;
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}

module.exports = new UserRepository();
