# Quiz Bíblico

Aplicação web interativa de **Quiz Bíblico** de Gênesis ao Apocalipse com doutrina adventista integrada, modo **Solo**, modo **Duelo 1×1 em tempo real** via WebSocket e **Placar Online** atualizado ao vivo.

## Principais Recursos

- **Banco de Dados Amplo e Sem Repetições**: Mais de 1.500 questões inéditas cobrindo os 66 livros da Bíblia Sagrada e as 28 Crenças Fundamentais Adventistas, divididas em **Fácil**, **Médio** e **Difícil**.
- **Regra Anti-Repetição**: O servidor registra o histórico de questões já respondidas por jogador e por sala para garantir que as perguntas não se repitam em partidas consecutivas até completar todo o ciclo do nível escolhido.
- **Quiz Solo (20 Questões)**: Correção imediata quando o jogador erra e revisão completa ao final com **explicação** e **referência bíblica** de todas as 20 perguntas.
- **Duelo 1×1 em Tempo Real**: Dois jogadores respondem simultaneamente às mesmas 20 questões; quem acertar primeiro ganha o ponto e avança para a próxima pergunta.
- **Placar Online Ao Vivo**: Ranking persistido em SQLite e sincronizado em tempo real via WebSocket para todos os usuários conectados.
- **Efeitos Sonoros e Visuais**: Síntese de áudio via Web Audio API (com botão para silenciar) e animações responsivas.

## Tecnologias

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Motion, Lucide Icons
- **Backend**: Node.js, Express, WebSocket (`ws`), SQLite (`better-sqlite3`)
- **Build**: Vite

## Como Executar Localmente

### Pré-requisitos

- Node.js 22+
- npm 10+

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/SEU_USUARIO/quiz-biblico.git
cd quiz-biblico

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente (opcional)
cp .env.example .env

# 4. Inicie em modo de desenvolvimento (porta 3000)
npm run dev
```

Acesse `http://localhost:3000` no navegador.

## Scripts Disponíveis

- `npm run dev` — Inicia o servidor Express + WebSocket + Vite em desenvolvimento.
- `npm run build` — Gera o bundle de produção em `dist/`.
- `npm run start` — Inicia o servidor em produção (`NODE_ENV=production`).
- `npm run lint` — Executa a verificação de tipos TypeScript (`tsc --noEmit`).

## Produção

```bash
npm run build
NODE_ENV=production npm start
```

O banco SQLite (`data/quiz.db`) é criado e populado automaticamente na primeira inicialização do servidor.

## Licença

Distribuído sob a licença MIT. Veja `LICENSE` para mais detalhes.
