import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * LISTAR NOTIFICAÇÕES
 */
export async function listarNotificacoes(
  req: Request,
  res: Response
) {
  try {
    const notificacoes =
      await prisma.notificacao.findMany({
        include: {
          usuario: true,
        },
      });

    res.status(200).json(notificacoes);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao listar notificações",
    });
  }
}

/**
 * BUSCAR NOTIFICAÇÃO POR ID
 */
export async function buscarNotificacaoPorId(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const notificacao =
      await prisma.notificacao.findUnique({
        where: {
          id: Number(id),
        },
        include: {
          usuario: true,
        },
      });

    if (!notificacao) {
      return res.status(404).json({
        erro: "Notificação não encontrada",
      });
    }

    res.status(200).json(notificacao);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao buscar notificação",
    });
  }
}

/**
 * CRIAR NOTIFICAÇÃO
 */
export async function criarNotificacao(
  req: Request,
  res: Response
) {
  try {
    const {
      usuario_id,
      titulo,
      mensagem,
    } = req.body;

    const usuario =
      await prisma.usuario.findUnique({
        where: {
          id: usuario_id,
        },
      });

    if (!usuario) {
      return res.status(404).json({
        erro: "Usuário não encontrado",
      });
    }

    const notificacao =
      await prisma.notificacao.create({
        data: {
          usuario_id,
          titulo,
          mensagem,
        },
      });

    res.status(201).json(notificacao);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao criar notificação",
    });
  }
}

/**
 * MARCAR COMO LIDA
 */
export async function marcarComoLida(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    const notificacao =
      await prisma.notificacao.update({
        where: {
          id: Number(id),
        },
        data: {
          lida: true,
        },
      });

    res.status(200).json(notificacao);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao atualizar notificação",
    });
  }
}

/**
 * DELETAR NOTIFICAÇÃO
 */
export async function deletarNotificacao(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    await prisma.notificacao.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      mensagem:
        "Notificação removida com sucesso",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Erro ao remover notificação",
    });
  }
}