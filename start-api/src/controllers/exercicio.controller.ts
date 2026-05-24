import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * LISTAR EXERCÍCIOS
 */
export async function listarExercicios(
  req: Request,
  res: Response
) {
  try {
    const exercicios = await prisma.exercicio.findMany({
      include: {
        aula: true,
        questoes: true,
      },
    });

    res.status(200).json(exercicios);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao listar exercícios",
    });
  }
}

/**
 * BUSCAR EXERCÍCIO POR ID
 */
export async function buscarExercicioPorId(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const exercicio =
      await prisma.exercicio.findUnique({
        where: {
          id: Number(id),
        },
        include: {
          aula: true,
          questoes: true,
        },
      });

    if (!exercicio) {
      return res.status(404).json({
        erro: "Exercício não encontrado",
      });
    }

    res.status(200).json(exercicio);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao buscar exercício",
    });
  }
}

/**
 * CRIAR EXERCÍCIO
 */
export async function criarExercicio(
  req: Request,
  res: Response
) {
  try {
    const {
      aula_id,
      titulo,
      descricao,
      aproveitamento_minimo,
    } = req.body;

    const aula = await prisma.aula.findUnique({
      where: {
        id: aula_id,
      },
    });

    if (!aula) {
      return res.status(404).json({
        erro: "Aula não encontrada",
      });
    }

    const exercicio =
      await prisma.exercicio.create({
        data: {
          aula_id,
          titulo,
          descricao,
          aproveitamento_minimo,
        },
      });

    res.status(201).json(exercicio);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao criar exercício",
    });
  }
}

/**
 * ATUALIZAR EXERCÍCIO
 */
export async function atualizarExercicio(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const exercicioExiste =
      await prisma.exercicio.findUnique({
        where: {
          id: Number(id),
        },
      });

    if (!exercicioExiste) {
      return res.status(404).json({
        erro: "Exercício não encontrado",
      });
    }

    const exercicio =
      await prisma.exercicio.update({
        where: {
          id: Number(id),
        },
        data: req.body,
      });

    res.status(200).json(exercicio);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao atualizar exercício",
    });
  }
}

/**
 * DELETAR EXERCÍCIO
 */
export async function deletarExercicio(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const exercicioExiste =
      await prisma.exercicio.findUnique({
        where: {
          id: Number(id),
        },
      });

    if (!exercicioExiste) {
      return res.status(404).json({
        erro: "Exercício não encontrado",
      });
    }

    await prisma.exercicio.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      mensagem: "Exercício removido com sucesso",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao deletar exercício",
    });
  }
}