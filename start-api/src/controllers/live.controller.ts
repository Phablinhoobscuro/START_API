import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * LISTAR LIVES
 */
export async function listarLives(
  req: Request,
  res: Response
) {
  try {
    const lives = await prisma.live.findMany({
      include: {
        aula: true,
      },
    });

    res.status(200).json(lives);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao listar lives",
    });
  }
}

/**
 * BUSCAR LIVE POR ID
 */
export async function buscarLivePorId(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const live = await prisma.live.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        aula: true,
      },
    });

    if (!live) {
      return res.status(404).json({
        erro: "Live não encontrada",
      });
    }

    res.status(200).json(live);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao buscar live",
    });
  }
}

/**
 * CRIAR LIVE
 */
export async function criarLive(
  req: Request,
  res: Response
) {
  try {
    const {
      aula_id,
      titulo,
      descricao,
      url_live,
      data_inicio,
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

    const live = await prisma.live.create({
      data: {
        aula_id,
        titulo,
        descricao,
        url_live,
        data_inicio: new Date(data_inicio),
      },
    });

    res.status(201).json(live);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao criar live",
    });
  }
}

/**
 * INICIAR LIVE
 */
export async function iniciarLive(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const live = await prisma.live.update({
      where: {
        id: Number(id),
      },
      data: {
        iniciada: true,
      },
    });

    res.status(200).json(live);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao iniciar live",
    });
  }
}

/**
 * ENCERRAR LIVE
 */
export async function encerrarLive(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const liveAtual =
      await prisma.live.findUnique({
        where: {
          id: Number(id),
        },
      });

    if (!liveAtual) {
      return res.status(404).json({
        erro: "Live não encontrada",
      });
    }

    const live = await prisma.live.update({
      where: {
        id: Number(id),
      },
      data: {
        encerrada: true,
        data_fim: new Date(),
      },
    });

    /**
     * REGRA:
     * LIVE FINALIZADA = VÍDEO GRAVADO
     */

    await prisma.video.create({
      data: {
        aula_id: liveAtual.aula_id,
        titulo: liveAtual.titulo,
        url_video: liveAtual.url_live,
        ao_vivo: false,
        gravado: true,
      },
    });

    res.status(200).json({
      mensagem:
        "Live encerrada e convertida em vídeo",
      live,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao encerrar live",
    });
  }
}

/**
 * DELETAR LIVE
 */
export async function deletarLive(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    await prisma.live.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      mensagem: "Live removida com sucesso",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao remover live",
    });
  }
}