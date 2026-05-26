# Backend Girassolis

Backend API para o sistema de login e registro do Girassolis usando Node.js, Express e MongoDB.

## 📋 Estrutura do Projeto

```
backend/
├── src/
│   ├── config/
│   │   └── db.js                 # Configuração de conexão com MongoDB
│   ├── controllers/
│   │   └── authController.js     # Lógica de autenticação (register, login)
│   ├── middleware/
│   │   ├── auth.js               # Verificação de JWT
│   │   └── validation.js         # Validação de dados com Joi
│   ├── models/
│   │   └── User.js               # Schema do usuário
│   ├── routes/
│   │   └── auth.js               # Rotas de autenticação
│   └── server.js                 # Arquivo principal do servidor
├── package.json
├── .env.example
└── README.md
```

## 🚀 Instalação

### 1. Instalar dependências

```bash
cd backend
npm install
```

### 2. Configurar variáveis de ambiente

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

Edite o arquivo `.env` e adicione suas credenciais:

```
MONGODB_URI=mongodb+srv://seu_usuario:sua_senha@seu_cluster.mongodb.net/girassolis
PORT=5000
JWT_SECRET=sua_chave_secreta_super_segura_aqui
NODE_ENV=development
```

### 3. Iniciar o servidor

Para modo de desenvolvimento (com nodemon):

```bash
npm run dev
```

Para modo de produção:

```bash
npm start
```

O servidor estará rodando em `http://localhost:5000`

## 📡 Endpoints da API

### 1. **Registro de Usuário**

**POST** `/api/auth/register`

**Body:**

```json
{
  "username": "usuario123",
  "display_name": "Seu Nome",
  "email": "usuario@email.com",
  "age": 21,
  "password": "senha123",
  "confirmPassword": "senha123"
}
```

**Response (201):**

```json
{
  "success": true,
  "message": "Usuário registrado com sucesso!",
  "data": {
    "user": {
      "id": "ObjectId",
      "username": "usuario123",
      "display_name": "Seu Nome",
      "email": "usuario@email.com",
      "age": 21,
      "profile_info": {
        "bio": "",
        "avatar": null,
        "preferences": {}
      }
    },
    "token": "jwt_token"
  }
}
```

### 2. **Login**

**POST** `/api/auth/login`

**Body:**

```json
{
  "email": "usuario@email.com",
  "password": "senha123"
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Login realizado com sucesso!",
  "data": {
    "user": {
      "id": "ObjectId",
      "username": "usuario123",
      "display_name": "Seu Nome",
      "email": "usuario@email.com",
      "age": 21,
      "profile_info": {
        "bio": "",
        "avatar": null,
        "preferences": {}
      }
    },
    "token": "jwt_token"
  }
}
```

### 3. **Obter Usuário Atual** (Protegido)

**GET** `/api/auth/me`

**Headers:**

```
Authorization: Bearer jwt_token
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "ObjectId",
      "username": "usuario123",
      "display_name": "Seu Nome",
      "email": "usuario@email.com",
      "age": 21,
      "profile_info": {
        "bio": "",
        "avatar": null,
        "preferences": {}
      }
    }
  }
}
```

## 📦 Banco de Dados

### Schema do Usuário

```
_id              : ObjectId       (Gerado automaticamente)
username         : String         (Único, 3-30 caracteres)
display_name     : String         (Até 50 caracteres)
email            : String         (Único, deve ser válido)
age              : Number         (13-120)
password         : String         (Hash com bcrypt, mínimo 6 caracteres)
profile_info     : Object
  ├── bio        : String         (Até 500 caracteres)
  ├── avatar     : String         (URL da imagem)
  └── preferences: Object         (Livre para expandir)
created_at       : Date           (Gerada automaticamente)
updated_at       : Date           (Gerada automaticamente)
```

## 🔐 Segurança

- Senhas são criptografadas com `bcryptjs` (10 rounds de salt)
- Tokens JWT expirando em 7 dias
- Validação de dados com `Joi`
- CORS habilitado para aceitar requisições do frontend
- Senhas nunca são retornadas nas respostas

## 🛠️ Próximos Passos

- Integrar endpoints do frontend (React Native/Expo)
- Adicionar refresh tokens
- Adicionar endpoints para atualizar perfil do usuário
- Adicionar logout com blacklist de tokens
- Implementar recuperação de senha
- Adicionar autenticação com OAuth (Google, GitHub, etc)

## 📝 Notas

- Sem a chave `MONGODB_URI` configurada, o servidor não será capaz de conectar
- O `JWT_SECRET` deve ser uma string forte e única
- Use variáveis de ambiente para não expor dados sensíveis
