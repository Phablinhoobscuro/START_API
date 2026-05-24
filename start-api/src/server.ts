import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";

// ROTAS
import usuarioRoutes from "./routes/usuario.routes";
import disciplinaRoutes from "./routes/disciplina.routes";
import aulaRoutes from "./routes/aula.routes";
import videoRoutes from "./routes/video.routes";
import resumoRoutes from "./routes/resumo.routes";
import exercicioRoutes from "./routes/exercicio.routes";
import questaoRoutes from "./routes/questao.routes";
import respostaAlunoRoutes from "./routes/respostaAluno.routes";
import progressoAlunoRoutes from "./routes/progressoAluno.routes";
import notificacaoRoutes from "./routes/notificacao.routes";
import liveRoutes from "./routes/live.routes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Swagger
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Start API",
      version: "1.0.0",
      description: "API da plataforma educacional Start",
    },
    servers: [
      {
        url: `http://localhost:${PORT}`,
      },
    ],
  },

  apis: ["./src/routes/*.ts"],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

app.use(
  "/docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

// ROTAS
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/disciplinas", disciplinaRoutes);
app.use("/api/aulas", aulaRoutes);
app.use("/api/videos", videoRoutes);
app.use("/api/resumos", resumoRoutes);
app.use("/api/exercicios", exercicioRoutes);
app.use("/api/questoes", questaoRoutes);
app.use("/api/respostas", respostaAlunoRoutes);
app.use("/api/progresso", progressoAlunoRoutes);
app.use("/api/notificacoes", notificacaoRoutes);
app.use("/api/lives", liveRoutes);



// Rota inicial
app.get("/", (req, res) => {
  res.send("🚀 API Start funcionando!");
});

// Inicialização
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📚 Swagger: http://localhost:${PORT}/docs`);
});