# 📦 Teste RS - Gestão de Produtos (Material Design 3)

Este projeto é uma aplicação Full Stack moderna para gestão de produtos, construída com foco em **Alta Fidelidade Visual (Android Material Design 3)** e seguindo rigorosos padrões de segurança e performance.

---

## 🚀 Como Rodar o Projeto

A maneira mais simples e recomendada é utilizando **Docker**.

### 🐳 Via Docker Compose (Recomendado)

Se você tem o Docker instalado, execute:

```bash
docker-compose up --build
```

Isso subirá automaticamente:
- **Frontend:** [http://localhost:8080](http://localhost:8080) (React + Vite + M3)
- **Backend:** [http://localhost:3000](http://localhost:3000) (Express API)
- **Banco de Dados:** MariaDB na porta `3307`

---

## 🛠️ Tecnologias e Arquitetura

### 🎨 Frontend (Material Design 3)
O frontend foi totalmente redesenhado para oferecer uma experiência "Premium":
- **React 19 + TypeScript + Vite**: Para um desenvolvimento ultra-rápido.
- **Material Design 3**: Utilização de tokens de cores, elevação tonal e formas arredondadas (`rounded-3xl`).
- **Tailwind CSS v4**: Estilização moderna e eficiente.
- **Lucide React**: Biblioteca de ícones minimalistas.
- **Hooks & Performance**:
    - `useMemo`: Otimização de cálculos de paginação.
    - `useCallback`: Estabilização de funções de busca para evitar re-renders.
    - `Context API`: Gerenciamento de estado global de autenticação.

### ⚙️ Backend (RESTful API)
- **Node.js + Express**: Servidor robusto e escalável.
- **Sequelize (ORM)**: Gestão do banco de dados MariaDB.
- **JWT (JSON Web Token)**: Autenticação segura via Bearer Token.
- **Bcrypt.js**: Criptografia de senhas (Hashing).
- **Segurança**: Validação de SKU único e proteção de estoque negativo.

---

## 🔐 Segurança e Variáveis de Ambiente

O projeto utiliza variáveis de ambiente para proteger dados sensíveis. 
**Importante:** Nunca commite seu arquivo `.env`.

Consulte os arquivos de exemplo:
- [Backend: `.env.example`](file:///./.env.example)
- [Frontend: `frontend/.env.example`](file:///./frontend/.env.example)

---

## 📑 Documentação da API

### Autenticação
- `POST /auth/register`: Criação de novo usuário.
- `POST /auth/login`: Login que retorna o token de acesso.

### Produtos (Protegido por JWT)
- `GET /products`: Listagem paginada (parâmetros `page`, `limit`).
- `GET /products/:id`: Detalhes de um produto.
- `POST /products`: Criação (Apenas Admin).
- `PUT /products/:id`: Edição (Apenas Admin).
- `DELETE /products/:id`: Soft Delete (Apenas Admin).

---

## 📋 Critérios de Aceite Atendidos

1. [x] **CRUD Completo:** Com validação de SKU e estoque.
2. [x] **Paginação:** Implementada no back e front.
3. [x] **JWT:** Proteção total de rotas.
4. [x] **Docker:** Stack completo funcional.
5. [x] **Qualidade de Código:** Sem segredos expostos, MVC organizado.
6. [x] **Uso de Hooks:** `useMemo`, `useCallback` e `useContext` aplicados.

---
*Desenvolvido com foco em qualidade técnica e estética visual.*
