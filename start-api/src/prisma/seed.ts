import { PrismaClient, TipoUsuario } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {

  console.log("🧹 Limpando banco...");

  await prisma.respostaAluno.deleteMany();
  await prisma.progressoAluno.deleteMany();
  await prisma.questao.deleteMany();
  await prisma.exercicio.deleteMany();
  await prisma.resumo.deleteMany();
  await prisma.video.deleteMany();
  await prisma.notificacao.deleteMany();
  await prisma.aula.deleteMany();
  await prisma.disciplina.deleteMany();
  await prisma.usuario.deleteMany();

  console.log("✅ Banco limpo!");

  // =========================================
  // SENHA PADRÃO
  // =========================================

  const senhaHash = await bcrypt.hash("123456", 10);

  // =========================================
  // ADMIN
  // =========================================

  console.log("👤 Criando administrador...");

  const admin = await prisma.usuario.create({
    data: {
      nome: "Administrador Start",
      email: "admin@start.com",
      senha: senhaHash,
      tipo_usuario: TipoUsuario.ADMIN,
      aprovado: true,
    },
  });

  // =========================================
  // PROFESSORES
  // =========================================

  console.log("👨‍🏫 Criando professores...");

  const professor1 = await prisma.usuario.create({
    data: {
      nome: "Carlos Matemática",
      email: "carlos@start.com",
      senha: senhaHash,
      tipo_usuario: TipoUsuario.PROFESSOR,
      aprovado: true,
    },
  });

  const professor2 = await prisma.usuario.create({
    data: {
      nome: "Fernanda Português",
      email: "fernanda@start.com",
      senha: senhaHash,
      tipo_usuario: TipoUsuario.PROFESSOR,
      aprovado: true,
    },
  });

  // =========================================
  // ALUNOS
  // =========================================

  console.log("🎓 Criando alunos...");

  const aluno1 = await prisma.usuario.create({
    data: {
      nome: "João Silva",
      email: "joao@start.com",
      senha: senhaHash,
      tipo_usuario: TipoUsuario.ALUNO,
      aprovado: true,
    },
  });

  const aluno2 = await prisma.usuario.create({
    data: {
      nome: "Maria Oliveira",
      email: "maria@start.com",
      senha: senhaHash,
      tipo_usuario: TipoUsuario.ALUNO,
      aprovado: true,
    },
  });

  // =========================================
  // DISCIPLINAS
  // =========================================

  console.log("📚 Criando disciplinas...");

  const matematica = await prisma.disciplina.create({
    data: {
      nome: "Matemática",
      descricao: "Operações básicas, frações e lógica matemática",
    },
  });

  const portugues = await prisma.disciplina.create({
    data: {
      nome: "Português",
      descricao: "Leitura, interpretação e gramática",
    },
  });

  // =========================================
  // AULAS
  // =========================================

  console.log("🎥 Criando aulas...");

  const aula1 = await prisma.aula.create({
    data: {
      titulo: "Introdução às Frações",
      descricao: "Aprenda o conceito básico de frações",
      ordem: 1,
      liberada: true,

      disciplina_id: matematica.id,
      professor_id: professor1.id,
    },
  });

  const aula2 = await prisma.aula.create({
    data: {
      titulo: "Interpretação de Texto",
      descricao: "Como compreender textos",
      ordem: 1,
      liberada: true,

      disciplina_id: portugues.id,
      professor_id: professor2.id,
    },
  });

  // =========================================
  // VIDEOS
  // =========================================

  console.log("📹 Criando vídeos...");

  await prisma.video.createMany({
    data: [
      {
        titulo: "Frações Básicas",
        url_video: "https://youtube.com/video1",
        aula_id: aula1.id,
      },
      {
        titulo: "Interpretação na prática",
        url_video: "https://youtube.com/video2",
        aula_id: aula2.id,
      },
    ],
  });

  // =========================================
  // RESUMOS
  // =========================================

  console.log("📝 Criando resumos...");

  await prisma.resumo.createMany({
    data: [
      {
        aula_id: aula1.id,
        conteudo:
          "Frações representam partes de um todo.",
      },
      {
        aula_id: aula2.id,
        conteudo:
          "A interpretação depende da compreensão do contexto.",
      },
    ],
  });

  // =========================================
  // EXERCICIOS
  // =========================================

  console.log("📋 Criando exercícios...");

  const exercicio1 = await prisma.exercicio.create({
    data: {
      titulo: "Exercícios de Frações",
      descricao: "Resolva as questões abaixo",
      aula_id: aula1.id,
    },
  });

  // =========================================
  // QUESTÕES
  // =========================================

  console.log("❓ Criando questões...");

  const questao1 = await prisma.questao.create({
    data: {
      exercicio_id: exercicio1.id,

      pergunta: "Quanto é 1/2 + 1/2?",

      alternativa_a: "1",
      alternativa_b: "2",
      alternativa_c: "0",
      alternativa_d: "1/4",

      resposta_correta: "A",
    },
  });

  // =========================================
  // RESPOSTAS
  // =========================================

  console.log("✅ Criando respostas dos alunos...");

  await prisma.respostaAluno.create({
    data: {
      aluno_id: aluno1.id,
      questao_id: questao1.id,
      resposta_marcada: "A",
      correta: true,
    },
  });

  // =========================================
  // PROGRESSO
  // =========================================

  console.log("📈 Criando progresso...");

  await prisma.progressoAluno.create({
    data: {
      aluno_id: aluno1.id,
      aula_id: aula1.id,

      porcentagem: 80,

      concluida: true,

      liberada: true,

      ultima_visualizacao: new Date(),
    },
  });

  // =========================================
  // NOTIFICAÇÕES
  // =========================================

  console.log("🔔 Criando notificações...");

  await prisma.notificacao.create({
    data: {
      usuario_id: aluno1.id,
      titulo: "Nova Aula Liberada",
      mensagem: "A próxima aula já está disponível.",
    },
  });

  console.log("✅ Seed executado com sucesso!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });