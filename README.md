# 🧳 Travel Board — Frontend

Frontend da aplicação **Travel Board**, desenvolvido como parte do MVP da Sprint de **Desenvolvimento Full Stack Básico** da Pós-Graduação em Engenharia de Software da PUC-Rio.

---

## ✨ Descrição

O **Travel Board** é uma aplicação web que permite organizar e acompanhar destinos de viagem em um único painel visual.

A aplicação resolve o problema da desorganização no planejamento de viagens, centralizando informações como:

- destinos
- status da viagem
- categoria
- orçamento estimado
- observações
- favoritos

O frontend foi desenvolvido como uma **SPA (Single Page Application)** utilizando apenas **HTML, CSS e JavaScript puro**, consumindo uma API REST.

---

## 🚀 Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Tailwind CSS (via CDN)
- Fetch API

---

## 📁 Estrutura do Projeto

```text
frontend/
├── index.html
├── css/
│   └── style.css
└── js/
    ├── api.js
    ├── app.js
    ├── state.js
    └── ui.js
```

---

## 🧠 Arquitetura do Frontend

A aplicação foi organizada de forma modular:

### `api.js`
Responsável pelas chamadas HTTP para a API.

### `state.js`
Armazena o estado global da aplicação:
- lista de destinos
- paginação
- filtros

### `ui.js`
Responsável pela renderização dos elementos visuais (cards).

### `app.js`
Controla:
- eventos da aplicação
- fluxo de dados
- integração entre UI e API
- controle do modal (create / edit / view)

---

## 🎯 Funcionalidades

- Listar destinos em cards
- Criar destino
- Editar destino
- Excluir destino
- Visualizar detalhes (modal view)
- Marcar/desmarcar favorito ⭐
- Filtros:
  - por status
  - por categoria
  - por busca textual
- Paginação
- Modal reutilizável (create / edit / view)

---

## 🔗 Integração com Backend

A aplicação consome a API REST em:

```text
http://127.0.0.1:5001
```

Rotas utilizadas:

- `GET /destinations`
- `GET /destinations/:id`
- `POST /destinations`
- `PUT /destinations/:id`
- `PUT /destinations/:id/favorite`
- `DELETE /destinations/:id`

---

## ▶️ Como Executar

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/travel-board-frontend.git
```

### 2. Acesse a pasta

```bash
cd travel-board-frontend
```

### 3. Certifique-se de que o backend está rodando

A API deve estar disponível em:

```text
http://127.0.0.1:5001
```

### 4. Abra o arquivo no navegador

```text
index.html
```

⚠️ Não é necessário servidor local  
✔ Atende ao requisito da disciplina

---

## ✅ Requisitos Atendidos

- SPA sem uso de frameworks (React, Vue, Angular)
- Execução direta via `index.html`
- Consumo completo da API
- Exibição em cards
- Estilização customizada
- Interatividade com o usuário

---

## 💡 Melhorias Futuras

- dashboard com métricas
- ordenação avançada
- animações e microinterações
- upload de imagens
- autenticação de usuários

---

## 👩‍💻 Autora

Pamela Fabia Iglesias de Godoy  
Projeto acadêmico — MVP 1  
Pós-Graduação em Engenharia de Software — PUC-Rio
