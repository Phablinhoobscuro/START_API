import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * LISTAR VÍDEOS
 */
export async function listarVideos(
  req: Request,
  res: Response
) {
  try {
    const videos = await prisma.video.findMany({
      include: {
        aula: true,
      },
      orderBy: {
        data_publicacao: "desc",
      },
    });

    res.status(200).json(videos);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao listar vídeos",
    });
  }
}

/**
 * BUSCAR VÍDEO POR ID
 */
export async function buscarVideoPorId(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const video = await prisma.video.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        aula: true,
      },
    });

    if (!video) {
      return res.status(404).json({
        erro: "Vídeo não encontrado",
      });
    }

    res.status(200).json(video);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao buscar vídeo",
    });
  }
}

/**
 * CRIAR VÍDEO
 */
export async function criarVideo(
  req: Request,
  res: Response
) {
  try {
    const {
      aula_id,
      titulo,
      url_video,
      ao_vivo,
      gravado,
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

    const video = await prisma.video.create({
      data: {
        aula_id,
        titulo,
        url_video,
        ao_vivo,
        gravado,
      },
    });

    res.status(201).json(video);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao criar vídeo",
    });
  }
}

/**
 * ATUALIZAR VÍDEO
 */
export async function atualizarVideo(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const videoExiste =
      await prisma.video.findUnique({
        where: {
          id: Number(id),
        },
      });

    if (!videoExiste) {
      return res.status(404).json({
        erro: "Vídeo não encontrado",
      });
    }

    const video = await prisma.video.update({
      where: {
        id: Number(id),
      },
      data: req.body,
    });

    res.status(200).json(video);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao atualizar vídeo",
    });
  }
}

/**
 * DELETAR VÍDEO
 */
export async function deletarVideo(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const videoExiste =
      await prisma.video.findUnique({
        where: {
          id: Number(id),
        },
      });

    if (!videoExiste) {
      return res.status(404).json({
        erro: "Vídeo não encontrado",
      });
    }

    await prisma.video.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      mensagem: "Vídeo removido com sucesso",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao deletar vídeo",
    });
  }
}