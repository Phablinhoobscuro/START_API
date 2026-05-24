import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function listarDisciplinas(
  req: Request,
  res: Response
) {
  const disciplinas =
    await prisma.disciplina.findMany();

  res.json(disciplinas);
}

export async function criarDisciplina(
  req: Request,
  res: Response
) {
  try {
    const disciplina =
      await prisma.disciplina.create({
        data: req.body,
      });

    res.status(201).json(disciplina);
  } catch (error) {
    res.status(500).json({
      erro: "Erro ao criar disciplina",
    });
  }
}