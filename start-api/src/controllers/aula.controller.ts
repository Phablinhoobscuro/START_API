import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * LISTAR TODAS AS AULAS
 */
export async function listarAulas(
  req: Request,
  res: Response
) {
  try {
    const aulas = await prisma.aula.findMany({
      include: {
        disciplina: true,
        professor: true,
        videos: true,
        resumos: true,
        exercicios: true,
      },
      orderBy: {
        ordem: "asc",
      },
    });

    res.status(200).json(aulas);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao listar aulas",
    });
  }
}

/**
 * BUSCAR AULA POR ID
 */
export async function buscarAulaPorId(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const aula = await prisma.aula.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        disciplina: true,
        professor: true,
        videos: true,
        resumos: true,
        exercicios: {
          include: {
            questoes: true,
          },
        },
      },
    });

    if (!aula) {
      return res.status(404).json({
        erro: "Aula não encontrada",
      });
    }

    res.status(200).json(aula);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao buscar aula",
    });
  }
}

/**
 * CRIAR AULA
 */
export async function criarAula(
  req: Request,
  res: Response
) {
  try {
    const {
      disciplina_id,
      professor_id,
      titulo,
      descricao,
      ordem,
      liberada,
    } = req.body;

    // Verifica disciplina
    const disciplina =
      await prisma.disciplina.findUnique({
        where: {
          id: disciplina_id,
        },
      });

    if (!disciplina) {
      return res.status(404).json({
        erro: "Disciplina não encontrada",
      });
    }

    // Verifica professor
    const professor =
      await prisma.usuario.findUnique({
        where: {
          id: professor_id,
        },
      });

    if (!professor) {
      return res.status(404).json({
        erro: "Professor não encontrado",
      });
    }

    // Verifica tipo
    if (professor.tipo_usuario !== "PROFESSOR") {
      return res.status(400).json({
        erro: "Usuário informado não é professor",
      });
    }

    // Verifica aprovação
    if (!professor.aprovado) {
      return res.status(400).json({
        erro: "Professor não aprovado",
      });
    }

    const aula = await prisma.aula.create({
      data: {
        disciplina_id,
        professor_id,
        titulo,
        descricao,
        ordem,
        liberada,
      },
    });

    res.status(201).json(aula);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao criar aula",
    });
  }
}

/**
 * ATUALIZAR AULA
 */
export async function atualizarAula(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const aulaExiste =
      await prisma.aula.findUnique({
        where: {
          id: Number(id),
        },
      });

    if (!aulaExiste) {
      return res.status(404).json({
        erro: "Aula não encontrada",
      });
    }

    const aula = await prisma.aula.update({
      where: {
        id: Number(id),
      },
      data: req.body,
    });

    res.status(200).json(aula);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao atualizar aula",
    });
  }
}

/**
 * DELETAR AULA
 */
export async function deletarAula(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const aulaExiste =
      await prisma.aula.findUnique({
        where: {
          id: Number(id),
        },
      });

    if (!aulaExiste) {
      return res.status(404).json({
        erro: "Aula não encontrada",
      });
    }

    await prisma.aula.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      mensagem: "Aula deletada com sucesso",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao deletar aula",
    });
  }
}