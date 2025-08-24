# API de Usuários (TypeScript + Express)

Uma API RESTful simples construída com **Node.js, Express e TypeScript**, que implementa operações **CRUD** (Create, Read, Update, Delete) para gerenciar usuários.  
Este projeto serve como base para estudos e pode ser facilmente expandido para uso com banco de dados real.

---

## 📌 Funcionalidades

- ✅ Listar todos os usuários  
- ✅ Buscar usuário por ID  
- ✅ Criar novo usuário  
- ✅ Atualizar usuário existente  
- ✅ Deletar usuário  

---

## 🛠️ Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)  
- [Express](https://expressjs.com/)  
- [TypeScript](https://www.typescriptlang.org/)  
- [ts-node-dev](https://www.npmjs.com/package/ts-node-dev)  

---

## 📂 Estrutura de Pastas

```
src/
 ├── routes/
 │    └── index.ts        # Definição das rotas
 ├── controllers/
 │    └── userController.ts # Lógica de cada rota
 ├── models/
 │    └── user.ts         # Modelo e dados em memória
 ├── app.ts               # Configuração do Express
 └── server.ts            # Inicialização do servidor
```

---

## ⚙️ Instalação e Uso

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/minha-api.git
cd minha-api
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Rode em modo desenvolvimento
```bash
npm run dev
```

Servidor rodando em:
```
http://localhost:3000
```

### 4. Build para produção
```bash
npm run build
npm start
```

---

## 📌 Endpoints da API

Base URL: `http://localhost:3000/api`

### 🔹 Listar usuários
**GET** `/users`

Retorna todos os usuários cadastrados.

---

### 🔹 Buscar usuário por ID
**GET** `/users/:id`

Exemplo:
```
GET /api/users/1
```

Resposta:
```json
{
  "id": 1,
  "name": "Gabriel",
  "email": "gabriel@example.com"
}
```

---

### 🔹 Criar novo usuário
**POST** `/users`

Body JSON:
```json
{
  "name": "Novo Usuário",
  "email": "novo@example.com"
}
```

Resposta:
```json
{
  "id": 3,
  "name": "Novo Usuário",
  "email": "novo@example.com"
}
```

---

### 🔹 Atualizar usuário
**PUT** `/users/:id`

Body JSON:
```json
{
  "name": "Usuário Atualizado",
  "email": "atualizado@example.com"
}
```

---

### 🔹 Deletar usuário
**DELETE** `/users/:id`

---

## 🧪 Testando com cURL

Exemplo criar usuário:
```bash
curl -X POST http://localhost:3000/api/users   -H "Content-Type: application/json"   -d '{"name": "Teste", "email": "teste@example.com"}'
```

---

## 📄 Licença

Este projeto é open-source sob a licença **MIT**.  
