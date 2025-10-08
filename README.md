# 💻 Crowdfunding Frontend

![Angular](https://img.shields.io/badge/Angular-19-red)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-06B6D4)
![License](https://img.shields.io/badge/License-MIT-yellow)

Interface web moderna para plataforma de financiamento coletivo usando **Angular 19** + **Tailwind CSS** + **Signals**.

## 🚀 Tecnologias

- **Angular 19** (Standalone Components)
- **TypeScript 5.6**
- **Tailwind CSS 3.4**
- **RxJS 7.8**
- **Signals** (reactive state)
- **JWT Authentication**

## 📋 Funcionalidades Planejadas

- ✅ Autenticação JWT
- 📋 Listagem de campanhas
- 🎯 Detalhes da campanha
- 💰 Sistema de contribuições
- 📊 Dashboard com estatísticas
- 🔍 Busca e filtros
- 📱 Design responsivo

## ⚙️ Instalação

```bash
npm install
```

## 🔧 Desenvolvimento

```bash
npm start
```

Navegue para `http://localhost:4200/`

## 🏗️ Build

```bash
npm run build
```

Os arquivos serão gerados em `dist/`

## 🧪 Testes

```bash
npm test
```

## 📂 Estrutura do Projeto

```
src/
├── app/
│   ├── core/              # Serviços singleton, guards, interceptors
│   ├── shared/            # Componentes, pipes, diretivas compartilhadas
│   ├── features/          # Features modules (lazy loaded)
│   │   ├── auth/
│   │   ├── campaigns/
│   │   ├── dashboard/
│   │   └── contributions/
│   ├── models/            # Interfaces e tipos
│   └── environments/      # Configurações de ambiente
```

## 🌐 Variáveis de Ambiente

Configure `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

## 🚀 Deploy (Vercel)

```bash
npm install -g vercel
vercel --prod
```

Ou configure deploy automático via GitHub Actions.

## 📝 Licença

MIT

---

**Desenvolvido por [Matheus](https://github.com/macmatheus)** 💪
