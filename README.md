[# TeamBase

**Gerenciador de membros de equipe** — CRUD completo com **Node.js + Express + React + MongoDB (Mongoose)**.

---

## 📁 Estrutura do projeto

```
teambase/
├── backend/
│   ├── server.js        ← API REST (Express + MongoDB / Mongoose)
│   └── package.json     ← dependências do backend
│
└── frontend/
    ├── public/
    │   └── index.html   ← HTML base do React
    ├── src/
    │   ├── index.js     ← entrada do React
    │   ├── index.css    ← reset global
    │   ├── App.js       ← toda a lógica e componentes
    │   └── App.css      ← estilos
    └── package.json     ← dependências do frontend
```

---

## ⚙️ Pré-requisitos — instale isso ANTES de tudo

### 1. Node.js (obrigatório)

Acesse: https://nodejs.org
Baixe a versão **LTS** (recomendada) e instale normalmente.

O Node já vem com o **npm** junto, que é o gerenciador de pacotes.

Para verificar se instalou corretamente, abra o terminal e rode:

```bash
node -v
npm -v
```

Você deve ver algo como:

```bash
v20.x.x
10.x.x
```

---

## 🚀 Como rodar o projeto

### Passo 1 — Extraia o ZIP

Extraia a pasta `teambase` em algum lugar do seu computador.

Exemplo:

* Desktop
* Documents
* Downloads

---

### Passo 2 — Instale e rode o Backend

Abra o terminal e navegue até a pasta do backend:

```bash
cd caminho/para/teambase/backend
```

Exemplos:

```bash
# Windows
cd C:\Users\SeuNome\Desktop\teambase\backend

# Mac / Linux
cd ~/Desktop/teambase/backend
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor:

```bash
node server.js
```

Se aparecer:

```bash
Backend rodando em http://localhost:3001
MongoDB conectado
```

Está funcionando corretamente.

⚠️ Deixe esse terminal aberto.

---

### Passo 3 — Instale e rode o Frontend

Abra **outro terminal** e vá até a pasta frontend:

```bash
cd caminho/para/teambase/frontend
```

Instale as dependências:

```bash
npm install
```

Depois inicie:

```bash
npm start
```

O navegador abrirá automaticamente:

```
http://localhost:3000
```

Caso não abra automaticamente, acesse manualmente.

---

## 🔄 Nas próximas vezes

Você não precisa rodar `npm install` novamente.

Apenas:

Terminal 1 — Backend

```bash
cd teambase/backend
node server.js
```

Terminal 2 — Frontend

```bash
cd teambase/frontend
npm start
```

---

## 🛑 Para parar o servidor

Pressione:

```
Ctrl + C
```

em qualquer terminal.

---

## 🌐 Endpoints da API

| Método | Rota                 | Descrição               |
| ------ | -------------------- | ----------------------- |
| GET    | /api/members         | Lista todos os membros  |
| GET    | /api/members?search= | Busca membros           |
| GET    | /api/members/:id     | Busca membro específico |
| POST   | /api/members         | Cria membro             |
| PUT    | /api/members/:id     | Atualiza membro         |
| DELETE | /api/members/:id     | Remove membro           |
| GET    | /api/stats           | Total de membros        |

---

## ✅ Funcionalidades

* Criar membro
* Listar membros
* Editar membro
* Remover membro
* Buscar membros
* Contador total
* Avatar automático
* Toast de notificações
* Layout moderno

---

## ✅ Validações

Nome:

* Obrigatório
* 2 a 80 caracteres

Email:

* Formato válido
* Não duplicado

Telefone:

* Formato brasileiro
* 10 ou 11 dígitos

---

## 🐛 Problemas comuns

### Node não reconhecido

Instale Node.js e reinicie o terminal.

---

### npm install falhou

Verifique internet e tente novamente:

```bash
npm install
```

---

### Porta 3001 em uso

Feche outros servidores rodando.

Ou reinicie o computador.

---

### Cannot GET /

Isso é normal.

Use:

```
http://localhost:3000
```

Não:

```
http://localhost:3001
```

---

### Frontend abre mas não carrega dados

Verifique se backend está rodando:

```bash
node server.js
```

---

## 🧠 Tecnologias usadas

* React
* Node.js
* Express
* MongoDB
* Mongoose
* CSS moderno

---

## 👩‍💻 Autora

**Mariane Hass (M4H_rz)**
Estudante de Desenvolvimento Full Stack

GitHub: https://github.com/M4Hzip

---

## 🎯 Sobre o Projeto

O **TeamBase** foi desenvolvido como parte do **processo seletivo da MM Tech**, com o objetivo de demonstrar habilidades em:

* Desenvolvimento Full Stack
* Construção de API REST
* Integração Frontend + Backend
* Banco de dados MongoDB
* CRUD completo com validações
* Organização de código e documentação

Projeto criado para avaliação técnica e portfólio profissional.

]