const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Username é obrigatório"],
      unique: true,
      trim: true,
      minlength: [3, "Username deve ter no mínimo 3 caracteres"],
      maxlength: [30, "Username deve ter no máximo 30 caracteres"],
    },
    display_name: {
      type: String,
      required: [true, "Nome de exibição é obrigatório"],
      trim: true,
      maxlength: [50, "Nome de exibição deve ter no máximo 50 caracteres"],
    },
    email: {
      type: String,
      required: [true, "Email é obrigatório"],
      unique: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Por favor fornece um email válido",
      ],
    },
    age: {
      type: Number,
      min: [13, "Você deve ter no mínimo 13 anos"],
      max: [120, "Idade inválida"],
    },
    password: {
      type: String,
      required: [true, "Senha é obrigatória"],
      minlength: [6, "Senha deve ter no mínimo 6 caracteres"],
      select: false, // Não retorna a senha por padrão
    },
    profile_info: {
      bio: {
        type: String,
        default: "",
        maxlength: [500, "Bio deve ter no máximo 500 caracteres"],
      },
      avatar: {
        type: String,
        default: null,
      },
      preferences: {
        type: Object,
        default: {},
      },
    },
    created_at: {
      type: Date,
      default: Date.now,
    },
    updated_at: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

// Middleware para fazer hash da senha antes de salvar
userSchema.pre("save", async function (next) {
  // Se a senha não foi modificada, pula o hashing
  if (!this.isModified("password")) {
    return next();
  }

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Método para comparar senhas
userSchema.methods.comparePassword = async function (passwordToCompare) {
  return await bcrypt.compare(passwordToCompare, this.password);
};

// Remover senha na serialização
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model("User", userSchema);
