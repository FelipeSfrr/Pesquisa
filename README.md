# Vue 3 Survey System 📊

Este projeto é um sistema de pesquisa de satisfação (NPS/CSAT) desenvolvido como teste técnico para avaliação Front-end. O sistema permite coletar respostas via wizard passo-a-passo e visualizar/gerenciar os dados em um painel administrativo.

🔗 **Deploy:** [INSIRA_SEU_LINK_DA_VERCEL_AQUI]

## 🛠️ Tecnologias Utilizadas

- **Vue 3** (Composition API + `<script setup>`)
- **TypeScript** (Tipagem estática para Interfaces e Componentes)
- **Vite** (Build tool e servidor de desenvolvimento)
- **Tailwind CSS** (Estilização utilitária)
- **ESLint + Prettier** (Padronização de código)
- **LocalStorage** (Persistência de dados sem backend)

## 🏗️ Arquitetura e Estrutura

O projeto foi estruturado focando na separação de responsabilidades (SoC), isolando a lógica de negócios da camada de visualização:

```text
src/
├── components/          # Componentes de UI reutilizáveis
│   ├── SurveyWizard.vue # Lógica do formulário step-by-step
│   └── AdminPanel.vue   # Listagem, edição e exclusão de respostas
├── services/            # Camada de Serviços (Lógica de Negócio)
│   ├── storage.ts       # Abstração do LocalStorage (CRUD)
│   └── respondent.ts    # Regra de identificação do usuário
├── types/               # Definições de Tipos TypeScript (Interfaces)
│   └── index.ts
└── App.vue              # Componente raiz e roteamento simples
