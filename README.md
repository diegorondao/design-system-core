
# Design System Core

[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.0+-blue.svg)](https://www.typescriptlang.org/)
[![Storybook](https://img.shields.io/badge/Storybook-7+-orange.svg)](https://storybook.js.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> **Design System Core** é um sistema de design escalável para aplicações web, focado em consistência visual, acessibilidade e agilidade no desenvolvimento de produtos.

## 📋 Sobre o Projeto

O **Design System Core** oferece uma base de componentes reutilizáveis, tokens de design e documentação interativa para acelerar a criação de interfaces modernas e acessíveis.


### 🎯 Diferenciais Técnicos

- **Componentização**: Biblioteca de componentes reutilizáveis e testados (Button, Input, Card, Badge, ...)
- **Acessibilidade**: Padrões WCAG e navegação por teclado
- **Tokens de Design**: Cores, espaçamentos e tipografia centralizados em `src/tokens`
- **Integração com Storybook**: Documentação viva e playground de componentes
- **Testes automatizados**: Garantia de qualidade e regressão
- **Pronto para CI/CD**: Scripts para build, lint, test e publicação

### 🏗️ Arquitetura do Projeto

```
┌─────────────────────────────────────────────┐
│            Design System Core               │
│  Componentes, tokens e documentação         │
└─────────────────────────────────────────────┘
	 │
 ┌───────┴────────┐
 │  src/          │
 │  stories/      │
 │  tests/        │
 │  .storybook/   │
 └────────────────┘
```


### 📁 Estrutura de Diretórios

```
src/
├── components/         # Componentes reutilizáveis (Button, Input, Card, Badge, ...)
├── tokens/             # Tokens de design (cores, espaçamentos, tipografia)
├── utils/              # Funções utilitárias
tests/                  # Testes automatizados
.storybook/             # Configuração do Storybook
```


## 🛠️ Tecnologias e Bibliotecas

- **React 18+**
- **TypeScript**
- **Storybook**
- **Jest + Testing Library**
- **ESLint + Prettier**
## 📦 Componentes Disponíveis

Todos os componentes utilizam tokens de design para garantir consistência visual.

### Exemplos:

- **Button**: Botão estilizado com variantes (primary, secondary, danger)
- **Input**: Campo de texto com label
- **Card**: Container visual para conteúdo
- **Badge**: Indicador de status/colorido

```tsx
import { Button, Input, Card, Badge } from './src/components';

<Button variant="primary">Salvar</Button>
<Input label="Nome" placeholder="Digite seu nome" />
<Card>Conteúdo do card</Card>
<Badge color="success">Ativo</Badge>
```

## 🚀 Instalação e Setup

### Pré-requisitos

- Node.js 16+
- npm

### 1. Clone o repositório

```bash
git clone https://github.com/diegorondao/design-system-core.git
cd design-system-core
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Rode o Storybook

```bash
npm run storybook
```

### 4. Rode os testes

```bash
npm test
```


## 📚 Exemplos de Uso

### Estrutura de Commits

```
feat: adiciona componente Input
feat: adiciona componente Card
feat: adiciona componente Badge
fix: corrige acessibilidade do Modal
docs: atualiza documentação do Storybook
refactor: refatora tokens de cor
```

## 🤝 Como Contribuir

1. Fork do projeto
2. Crie uma branch para sua feature

```bash
git checkout -b feature/novo-componente
```

3. Desenvolva sua feature seguindo os padrões do projeto
4. Execute os testes
5. Commit e push

```bash
git commit -m "feat: adiciona novo componente"
git push origin feature/novo-componente
```

6. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.
