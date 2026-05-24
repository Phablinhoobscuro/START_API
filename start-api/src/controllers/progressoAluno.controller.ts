import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * LISTAR PROGRESSOS
 */
export async function listarProgressos(
  req: Request,
  res: Response
) {
  try {
    const progressos =
      await prisma.progressoAluno.findMany({
        include: {
          aluno: true,
          aula: true,
        },
      });

    res.status(200).json(progressos);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao listar progressos",
    });
  }
}

/**
 * BUSCAR PROGRESSO POR ID
 */
export async function buscarProgressoPorId(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const progresso =
      await prisma.progressoAluno.findUnique({
        where: {
          id: Number(id),
        },
        include: {
          aluno: true,
          aula: true,
        },
      });

    if (!progresso) {
      return res.status(404).json({
        erro: "Progresso não encontrado",
      });
    }

    res.status(200).json(progresso);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao buscar progresso",
    });
  }
}

/**
 * CRIAR PROGRESSO
 */
export async function criarProgresso(
  req: Request,
  res: Response
) {
  try {
    const {
      aluno_id,
      aula_id,
      porcentagem,
      concluida,
    } = req.body;

    // valida aluno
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

    // valida aula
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

    // regra de desbloqueio
    const liberada = porcentagem >= 60;

    const progresso =
      await prisma.progressoAluno.create({
        data: {
          aluno_id,
          aula_id,
          porcentagem,
          concluida,
          liberada,
          ultima_visualizacao: new Date(),
        },
      });

    res.status(201).json(progresso);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao criar progresso",
    });
  }
}

/**
 * ATUALIZAR PROGRESSO
 */
export async function atualizarProgresso(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const progressoExiste =
      await prisma.progressoAluno.findUnique({
        where: {
          id: Number(id),
        },
      });

    if (!progressoExiste) {
      return res.status(404).json({
        erro: "Progresso não encontrado",
      });
    }

    const porcentagem =
      req.body.porcentagem ??
      progressoExiste.porcentagem;

    // regra dos 60%
    const liberada = porcentagem >= 60;

    const progresso =
      await prisma.progressoAluno.update({
        where: {
          id: Number(id),
        },
        data: {
          ...req.body,
          liberada,
          ultima_visualizacao: new Date(),
        },
      });

    res.status(200).json(progresso);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao atualizar progresso",
    });
  }
}

/**
 * DELETAR PROGRESSO
 */
export async function deletarProgresso(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const progressoExiste =
      await prisma.progressoAluno.findUnique({
        where: {
          id: Number(id),
        },
      });

    if (!progressoExiste) {
      return res.status(404).json({
        erro: "Progresso não encontrado",
      });
    }

    await prisma.progressoAluno.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      mensagem: "Progresso removido com sucesso",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao remover progresso",
    });
  }
}