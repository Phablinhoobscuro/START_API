import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * LISTAR RESPOSTAS
 */
export async function listarRespostas(
  req: Request,
  res: Response
) {
  try {
    const respostas =
      await prisma.respostaAluno.findMany({
        include: {
          aluno: true,
          questao: true,
        },
      });

    res.status(200).json(respostas);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao listar respostas",
    });
  }
}

/**
 * BUSCAR RESPOSTA POR ID
 */
export async function buscarRespostaPorId(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const resposta =
      await prisma.respostaAluno.findUnique({
        where: {
          id: Number(id),
        },
        include: {
          aluno: true,
          questao: true,
        },
      });

    if (!resposta) {
      return res.status(404).json({
        erro: "Resposta não encontrada",
      });
    }

    res.status(200).json(resposta);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao buscar resposta",
    });
  }
}

/**
 * CRIAR RESPOSTA
 */
export async function criarResposta(
  req: Request,
  res: Response
) {
  try {
    const {
      aluno_id,
      questao_id,
      resposta_marcada,
    } = req.body;

    // verifica aluno
    const aluno = await prisma.usuario.findUnique({
      where: {
        id: aluno_id,
      },
    });

    if (!aluno) {
      return res.status(404).json({
        erro: "Aluno não encontrado",
      });
    }

    // verifica questão
    const questao =
      await prisma.questao.findUnique({
        where: {
          id: questao_id,
        },
      });

    if (!questao) {
      return res.status(404).json({
        erro: "Questão não encontrada",
      });
    }

    // valida resposta correta
    const correta =
      resposta_marcada ===
      questao.resposta_correta;

    const resposta =
      await prisma.respostaAluno.create({
        data: {
          aluno_id,
          questao_id,
          resposta_marcada,
          correta,
        },
      });

    res.status(201).json(resposta);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao registrar resposta",
    });
  }
}

/**
 * DELETAR RESPOSTA
 */
export async function deletarResposta(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const respostaExiste =
      await prisma.respostaAluno.findUnique({
        where: {
          id: Number(id),
        },
      });

    if (!respostaExiste) {
      return res.status(404).json({
        erro: "Resposta não encontrada",
      });
    }

    await prisma.respostaAluno.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      mensagem: "Resposta removida com sucesso",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao remover resposta",
    });
  }
}