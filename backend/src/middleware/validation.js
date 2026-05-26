const Joi = require("joi");

// Validação de registro
const validateRegister = (data) => {
  const schema = Joi.object({
    username: Joi.string().alphanum().min(3).max(30).required().messages({
      "string.alphanum": "Username deve conter apenas letras e números",
      "string.min": "Username deve ter no mínimo 3 caracteres",
      "string.max": "Username deve ter no máximo 30 caracteres",
      "any.required": "Username é obrigatório",
    }),
    display_name: Joi.string().max(50).required().messages({
      "string.max": "Nome deve ter no máximo 50 caracteres",
      "any.required": "Nome de exibição é obrigatório",
    }),
    email: Joi.string().email().required().messages({
      "string.email": "Email deve ser válido",
      "any.required": "Email é obrigatório",
    }),
    age: Joi.number().min(13).max(120).required().messages({
      "number.min": "Você deve ter no mínimo 13 anos",
      "number.max": "Idade inválida",
      "any.required": "Idade é obrigatória",
    }),
    password: Joi.string().min(6).required().messages({
      "string.min": "Senha deve ter no mínimo 6 caracteres",
      "any.required": "Senha é obrigatória",
    }),
    confirmPassword: Joi.string()
      .valid(Joi.ref("password"))
      .required()
      .messages({
        "any.only": "As senhas não conferem",
        "any.required": "Confirmação de senha é obrigatória",
      }),
  });

  return schema.validate(data, { abortEarly: false });
};

// Validação de login
const validateLogin = (data) => {
  const schema = Joi.object({
    email: Joi.string().email().required().messages({
      "string.email": "Email deve ser válido",
      "any.required": "Email é obrigatório",
    }),
    password: Joi.string().required().messages({
      "any.required": "Senha é obrigatória",
    }),
  });

  return schema.validate(data, { abortEarly: false });
};

module.exports = {
  validateRegister,
  validateLogin,
};
