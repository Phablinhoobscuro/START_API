import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * LISTAR QUESTÕES
 */
export async function listarQuestoes(
  req: Request,
  res: Response
) {
  try {
    const questoes = await prisma.questao.findMany({
      include: {
        exercicio: true,
      },
    });

    res.status(200).json(questoes);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao listar questões",
    });
  }
}

/**
 * BUSCAR QUESTÃO POR ID
 */
export async function buscarQuestaoPorId(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const questao = await prisma.questao.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        exercicio: true,
      },
    });

    if (!questao) {
      return res.status(404).json({
        erro: "Questão não encontrada",
      });
    }

    res.status(200).json(questao);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao buscar questão",
    });
  }
}

/**
 * CRIAR QUESTÃO
 */
export async function criarQuestao(
  req: Request,
  res: Response
) {
  try {
    const {
      exercicio_id,
      pergunta,
      alternativa_a,
      alternativa_b,
      alternativa_c,
      alternativa_d,
      resposta_correta,
    } = req.body;

    const exercicio =
      await prisma.exercicio.findUnique({
        where: {
          id: exercicio_id,
        },
      });

    if (!exercicio) {
      return res.status(404).json({
        erro: "Exercício não encontrado",
      });
    }

    const questao = await prisma.questao.create({
      data: {
        exercicio_id,
        pergunta,
        alternativa_a,
        alternativa_b,
        alternativa_c,
        alternativa_d,
        resposta_correta,
      },
    });

    res.status(201).json(questao);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao criar questão",
    });
  }
}

/**
 * ATUALIZAR QUESTÃO
 */
export async function atualizarQuestao(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const questaoExiste =
      await prisma.questao.findUnique({
        where: {
          id: Number(id),
        },
      });

    if (!questaoExiste) {
      return res.status(404).json({
        erro: "Questão não encontrada",
      });
    }

    const questao = await prisma.questao.update({
      where: {
        id: Number(id),
      },
      data: req.body,
    });

    res.status(200).json(questao);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao atualizar questão",
    });
  }
}

/**
 * DELETAR QUESTÃO
 */
export async function deletarQuestao(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const questaoExiste =
      await prisma.questao.findUnique({
        where: {
          id: Number(id),
        },
      });

    if (!questaoExiste) {
      return res.status(404).json({
        erro: "Questão não encontrada",
      });
    }

    await prisma.questao.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      mensagem: "Questão removida com sucesso",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao deletar questão",
    });
  }
}