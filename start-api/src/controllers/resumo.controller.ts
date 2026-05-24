import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * LISTAR RESUMOS
 */
export async function listarResumos(
  req: Request,
  res: Response
) {
  try {
    const resumos = await prisma.resumo.findMany({
      include: {
        aula: true,
      },
    });

    res.status(200).json(resumos);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao listar resumos",
    });
  }
}

/**
 * BUSCAR RESUMO POR ID
 */
export async function buscarResumoPorId(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const resumo = await prisma.resumo.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        aula: true,
      },
    });

    if (!resumo) {
      return res.status(404).json({
        erro: "Resumo não encontrado",
      });
    }

    res.status(200).json(resumo);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao buscar resumo",
    });
  }
}

/**
 * CRIAR RESUMO
 */
export async function criarResumo(
  req: Request,
  res: Response
) {
  try {
    const {
      aula_id,
      conteudo,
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

    const resumo = await prisma.resumo.create({
      data: {
        aula_id,
        conteudo,
      },
    });

    res.status(201).json(resumo);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao criar resumo",
    });
  }
}

/**
 * ATUALIZAR RESUMO
 */
export async function atualizarResumo(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const resumoExiste =
      await prisma.resumo.findUnique({
        where: {
          id: Number(id),
        },
      });

    if (!resumoExiste) {
      return res.status(404).json({
        erro: "Resumo não encontrado",
      });
    }

    const resumo = await prisma.resumo.update({
      where: {
        id: Number(id),
      },
      data: req.body,
    });

    res.status(200).json(resumo);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao atualizar resumo",
    });
  }
}

/**
 * DELETAR RESUMO
 */
export async function deletarResumo(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const resumoExiste =
      await prisma.resumo.findUnique({
        where: {
          id: Number(id),
        },
      });

    if (!resumoExiste) {
      return res.status(404).json({
        erro: "Resumo não encontrado",
      });
    }

    await prisma.resumo.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      mensagem: "Resumo removido com sucesso",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao deletar resumo",
    });
  }
}