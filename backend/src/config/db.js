const { MongoClient, ServerApiVersion } = require("mongodb");

let mongoClient;
let db;

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;

    mongoClient = new MongoClient(uri, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
    });

    // Connect to MongoDB
    await mongoClient.connect();

    // Get database instance
    db = mongoClient.db(process.env.MONGODB_DB || "girassolis");

    // Send a ping to confirm connection
    await db.admin().command({ ping: 1 });
    console.log(" MongoDB conectado com sucesso!");
    console.log(` Banco de dados: ${process.env.MONGODB_DB || "girassolis"}`);

    return { mongoClient, db };
  } catch (error) {
    console.error(` Erro ao conectar MongoDB: ${error.message}`);
    process.exit(1);
  }
};

const getDB = () => {
  if (!db) {
    throw new Error(
      "Banco de dados não inicializado. Chame connectDB primeiro.",
    );
  }
  return db;
};

const closeDB = async () => {
  if (mongoClient) {
    await mongoClient.close();
    console.log("MongoDB desconectado");
  }
};

module.exports = {
  connectDB,
  getDB,
  closeDB,
};
