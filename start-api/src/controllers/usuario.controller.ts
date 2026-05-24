import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function listarUsuarios(
  req: Request,
  res: Response
) {
  const usuarios = await prisma.usuario.findMany();

  res.json(usuarios);
}

export async function criarUsuario(
  req: Request,
  res: Response
) {
  try {
    const usuario = await prisma.usuario.create({
      data: req.body,
    });

    res.status(201).json(usuario);
  } catch (error) {
    res.status(500).json({
      erro: "Erro ao criar usuário",
    });
  }
}