# 📚 Gerador de Plano de Estudos com IA

Aplicação web que gera planos de estudo personalizados com base no nível do usuário, utilizando Inteligência Artificial.

---

## 🚀 Funcionalidades

* Seleção de nível de ensino:

  * Fundamental
  * Médio
  * Técnico
  * Faculdade
* Geração automática de plano de estudos com IA
* Interface simples e intuitiva
* Integração com API de LLM (Groq)

---

## 🧠 Tecnologias Utilizadas

### Frontend

* React
* Vite
* JavaScript
* React Markdown

### Backend

* Node.js
* Express
* API Groq (LLM - LLaMA 3.1)

---

## 📂 Estrutura do Projeto

```
gerador-de-estudos/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   └── routes/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── App.jsx
│   └── package.json
│
└── README.md
```

---

## ⚙️ Como Rodar o Projeto

### 🔧 Backend

```bash
cd backend
npm install
node server.js
```

Servidor rodando em:

```
http://localhost:3000
```

---

### 💻 Frontend

```bash
cd frontend
npm install
npm run dev
```

Aplicação rodando em:

```
http://localhost:5173
```

---

## 🔐 Variáveis de Ambiente

Crie um arquivo `.env` na pasta do backend:

```
GROQ_API_KEY=sua_chave_aqui
```

---

## 🧪 Como Usar

1. Acesse o frontend no navegador
2. Escolha o nível de ensino
3. Clique em **"Gerar Plano"**
4. Receba um plano de estudos gerado por IA

---

## 🤖 Integração com IA

A aplicação utiliza a API da Groq com o modelo:

```
llama-3.1-8b-instant
```

---

## 🎯 Objetivo do Projeto

Este projeto foi desenvolvido com fins educacionais para:

* Praticar integração com APIs de IA
* Trabalhar com frontend e backend
* Aplicar conceitos de React e Node.js
* Criar uma aplicação real para portfólio

---

## 📌 Melhorias Futuras

* Interface com Tailwind CSS
* Histórico de planos gerados
* Login de usuários
* Exportar plano em PDF
* Deploy em produção

---

## 👨‍💻 Autor

Desenvolvido por **Vamberto Lopes**

---

## ⭐ Considerações

Projeto simples, mas com aplicação prática de tecnologias modernas e integração com IA.

Se gostou, deixe uma ⭐ no repositório!
