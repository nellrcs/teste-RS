# 🎨 Teste RS - Frontend (Material Design 3)

Esta é a interface do usuário do sistema de Gestão de Produtos, desenvolvida seguindo as diretrizes do **Material Design 3 (M3)**.

## ✨ Destaques Visuais
- **Sistema de Cores Dinâmico:** Uso de tokens `primary`, `surface-container`, `on-surface`, etc.
- **Formas Arredondadas:** Containers com `rounded-[2.5rem]` e botões `rounded-full`.
- **Animações Fluidas:** Transições suaves de entrada e feedback tátil em botões.

## 🛠️ Tecnologias
- **React 19 + TypeScript**
- **Vite** (Build Tool)
- **Tailwind CSS v4** (Utility-first CSS)
- **React Router Dom** (Navegação)
- **Axios** (Integração com API)

## 🧩 Otimizações (Hooks)

### `useMemo`
Implementado em `ProductList.tsx` para memorizar os cálculos de metadados da paginação (`hasPrev`, `hasNext`, `totalPages`). 
*Justificativa:* Evita que o React recalcule essas lógicas matemáticas simples em re-renders causados por outros estados (como abertura de menus ou carregamento de ícones).

### `useCallback`
Implementado em `ProductList.tsx` para a função `fetchProducts`.
*Justificativa:* Estabiliza a referência da função, permitindo que ela seja passada com segurança para o array de dependências do `useEffect` sem causar loops infinitos de renderização.

### `useContext`
Implementado em `AuthContext.tsx`.
*Justificativa:* Gerencia o estado global de autenticação (Token, Usuário e Role) de forma centralizada, permitindo que qualquer componente da árvore verifique as permissões de forma instantânea.

## ⚙️ Configuração Local

1. Copie o arquivo de exemplo: `cp .env.example .env`
2. Instale as dependências: `npm install`
3. Rode o ambiente de dev: `npm run dev`
