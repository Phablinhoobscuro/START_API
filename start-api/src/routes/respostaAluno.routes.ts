import { Router } from "express";

import {
  listarRespostas,
  buscarRespostaPorId,
  criarResposta,
  deletarResposta,
} from "../controllers/respostaAluno.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Respostas
 *   description: Respostas dos alunos
 */

/**
 * @swagger
 * /api/respostas:
 *   get:
 *     summary: Lista respostas
 *     tags: [Respostas]
 *     responses:
 *       200:
 *         description: Lista de respostas
 */
router.get("/", listarRespostas);

/**
 * @swagger
 * /api/respostas/{id}:
 *   get:
 *     summary: Busca resposta por ID
 *     tags: [Respostas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *
 *     responses:
 *       200:
 *         description: Resposta encontrada
 */
router.get("/:id", buscarRespostaPorId);

/**
 * @swagger
 * /api/respostas:
 *   post:
 *     summary: Registra resposta do aluno
 *     tags: [Respostas]
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *
 *             required:
 *               - aluno_id
 *               - questao_id
 *               - resposta_marcada
 *
 *             properties:
 *               aluno_id:
 *                 type: integer
 *                 example: 1
 *
 *               questao_id:
 *                 type: integer
 *                 example: 1
 *
 *               resposta_marcada:
 *                 type: string
 *                 example: B
 *
 *     responses:
 *       201:
 *         description: Resposta registrada
 */
router.post("/", criarResposta);

/**
 * @swagger
 * /api/respostas/{id}:
 *   delete:
 *     summary: Remove resposta
 *     tags: [Respostas]
 *
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *
 *     responses:
 *       200:
 *         description: Resposta removida
 */
router.delete("/:id", deletarResposta);

export default router;