# Integrated Operations Center

Centro de Operações Integrado - Dashboard de monitoramento de sensores com suporte a tema claro/escuro.

## 🚀 Como Rodar o Projeto

Este projeto requer dois servidores rodando simultaneamente: o servidor da aplicação React e o servidor de API (JSON Server).

### Pré-requisitos

```bash
npm install
```

### Executando o Projeto

**Opção 1: Usando dois terminais (recomendado)**

Terminal 1 - Servidor da API:
```bash
npm run server
```
O servidor JSON estará disponível em [http://localhost:3001](http://localhost:3001)

Terminal 2 - Aplicação React:
```bash
npm start
```
A aplicação estará disponível em [http://localhost:3000](http://localhost:3000)

**Opção 2: Em background (Windows PowerShell)**

```powershell
Start-Process npm -ArgumentList "run", "server"
npm start
```

### Scripts Disponíveis

#### `npm run server`

Inicia o servidor JSON Server na porta 3001.\
Este servidor fornece a API REST mockada usando o arquivo `db.json`.

#### `npm start`

Executa a aplicação em modo de desenvolvimento.\
Abra [http://localhost:3000](http://localhost:3000) para visualizar no navegador.

A página recarrega automaticamente quando você faz alterações.\
Erros de lint também são exibidos no console.

#### `npm run build`

Compila a aplicação para produção na pasta `build`.\
Agrupa o React em modo de produção e otimiza para melhor performance.

#### `npm test`

Executa os testes em modo interativo.\
Veja mais sobre [running tests](https://facebook.github.io/create-react-app/docs/running-tests).

## 📋 Funcionalidades

- ✅ Dashboard responsivo com métricas em tempo real
- ✅ Gráficos de linha e donut para visualização de dados
- ✅ Tabela de sensores com filtros e busca
- ✅ Tema claro/escuro
- ✅ Edição de sensores via modal
- ✅ Design moderno com Tailwind CSS e Shadcn UI

## 🛠️ Tecnologias

- React 19
- TypeScript
- Tailwind CSS
- Chart.js / React-chartjs-2
- Radix UI
- JSON Server
- Lucide React (ícones)

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
