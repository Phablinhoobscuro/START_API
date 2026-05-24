# 🚀 Start API

A **Start API** é o back-end oficial do projeto **Start**, uma plataforma educacional voltada para crianças e adolescentes em situação de vulnerabilidade social.

O projeto busca fornecer:

* 📚 Ensino complementar
* 🎥 Videoaulas
* 📝 Exercícios e atividades
* 📈 Acompanhamento de desempenho
* 🔔 Notificações
* 📡 Lives e conteúdos gravados

Tudo isso integrado a um aplicativo mobile e às aulas presenciais realizadas aos sábados no UniSales.

---

# 🎯 Objetivos do Projeto

O Start tem como missão:

* Combater desigualdade educacional
* Incentivar o acesso à educação
* Criar novas perspectivas para jovens em áreas vulneráveis
* Auxiliar no acompanhamento do desenvolvimento dos alunos

---

# 🌍 ODS Atendidas

## ODS 4 — Educação de Qualidade

Garantir educação inclusiva, equitativa e de qualidade.

## ODS 10 — Redução das Desigualdades

Reduzir desigualdades sociais e ampliar oportunidades.

---

# 🧠 Tecnologias Utilizadas

| Tecnologia | Função                 |
| ---------- | ---------------------- |
| Node.js    | Runtime da aplicação   |
| TypeScript | Tipagem e organização  |
| Express    | API REST               |
| Prisma ORM | Comunicação com banco  |
| PostgreSQL | Banco de dados         |
| Swagger    | Documentação da API    |
| bcryptjs   | Criptografia de senhas |
| JWT        | Autenticação (futuro)  |

---

# 🏗️ Arquitetura do Sistema

```txt
Mobile App / Front-end
            ⇅
     API REST (Express)
            ⇅
      Prisma ORM
            ⇅
       PostgreSQL
```

---

# ⚙️ Requisitos

| Ferramenta | Versão recomendada |
| ---------- | ------------------ |
| Node.js    | 18+                |
| npm        | 9+                 |
| PostgreSQL | 13+                |
| Prisma     | 5+                 |

---

# 🚀 Instalação do Projeto

## 1. Clone o projeto

```bash
git clone https://github.com/seu-repositorio/start-api.git
```

---

## 2. Acesse a pasta

```bash
cd start-api
```

---

## 3. Instale as dependências

```bash
npm install
```

---

# 🛢️ Configuração do Banco

## Criar banco PostgreSQL

```sql
CREATE DATABASE START_BD;
```

---

# 🔐 Variáveis de Ambiente

Crie um arquivo `.env`:

```env
DATABASE_URL="postgresql://postgres:SUA_SENHA@localhost:5432/START_BD?schema=public"

PORT=3001

JWT_SECRET="sua_chave_jwt"
```

---

# 🧩 Prisma

## Gerar Prisma Client

```bash
npx prisma generate
```

---

## Rodar migrations

```bash
npx prisma migrate dev --name init
```

---

## Popular banco com seed

```bash
npx ts-node prisma/seed.ts
```

---

# ▶️ Executar Projeto

## Ambiente de desenvolvimento

```bash
npm run dev
```

Servidor:

```txt
http://localhost:3001
```

Swagger:

```txt
http://localhost:3001/docs
```

---

# 📚 Funcionalidades da API

# 👥 Usuários

* Cadastro de usuários
* Controle de permissões
* Tipos:

  * ALUNO
  * PROFESSOR
  * ADMIN

---

# 📘 Disciplinas

* Criar disciplinas
* Listar disciplinas
* Editar disciplinas
* Remover disciplinas

---

# 🎓 Aulas

* Cadastro de aulas
* Associação com disciplina
* Associação com professor
* Controle de ordem e desbloqueio

---

# 🎥 Vídeos

* Videoaulas
* Lives
* Gravações automáticas

---

# 📝 Resumos

* Conteúdo textual das aulas
* Apoio ao estudo

---

# 📋 Exercícios

* Exercícios por aula
* Controle de aproveitamento mínimo

---

# ❓ Questões

* Questões de múltipla escolha
* Correção automática

---

# ✅ Respostas do Aluno

* Registro de respostas
* Correção
* Histórico de desempenho

---

# 📈 Progresso do Aluno

Controle de:

* Porcentagem concluída
* Aulas liberadas
* Última visualização
* Conclusão da aula

---

# 🔔 Notificações

* Avisos do sistema
* Comunicados
* Atualizações importantes

---

# 📡 Lives

* Controle de transmissões
* Conversão automática para vídeo gravado

---

# 🔐 Regras de Permissão

## 👨‍🎓 ALUNO

Pode:

* assistir aulas
* responder exercícios
* visualizar progresso

Não pode:

* gerenciar conteúdo

---

## 👨‍🏫 PROFESSOR

Pode:

* criar aulas
* criar vídeos
* criar exercícios
* gerenciar conteúdos

---

## 👑 ADMIN

Pode:

* acesso total ao sistema

---

# 📁 Estrutura do Projeto

```txt
src/
 ├── controllers/
 ├── routes/
 ├── middleware/
 ├── prisma/
 ├── utils/
 ├── swagger/
 └── server.ts
```

---

# 📚 Swagger

A documentação Swagger está disponível em:

```txt
http://localhost:3001/docs
```

---

# 🧪 Testes da API

Os testes podem ser feitos utilizando:

* Swagger
* Postman
* Insomnia

---

# 🧰 Scripts Úteis

| Comando                | Descrição                 |
| ---------------------- | ------------------------- |
| npm run dev            | Inicia API                |
| npm run build          | Compila TypeScript        |
| npm start              | Executa build             |
| npx prisma studio      | Interface visual do banco |
| npx prisma migrate dev | Executa migrations        |
| npx prisma generate    | Gera Prisma Client        |

---

# 👨‍💻 Equipe

Projeto desenvolvido por:

* Phablo Escobar Ramos Correia
* Amanda Mendes Cezario
* Ismailer Gregório Gomes Junior

UniSales — Centro Universitário Salesiano

---

# 🌍 Licença

Projeto acadêmico e social.

Uso livre para fins educacionais.

---

# 💡 Futuras Implementações

* Autenticação JWT
* Upload de arquivos
* Upload de vídeos
* Dashboard administrativo
* Gamificação
* Sistema de conquistas
* Chat em tempo real
* Notificações push
* Integração mobile completa

---

# ❤️ Projeto Start

Educação transforma caminhos.
