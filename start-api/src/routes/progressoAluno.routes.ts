import { Router } from "express";

import {
  listarProgressos,
  buscarProgressoPorId,
  criarProgresso,
  atualizarProgresso,
  deletarProgresso,
} from "../controllers/progressoAluno.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Progresso
 *   description: Controle de progresso dos alunos
 */

/**
 * @swagger
 * /api/progresso:
 *   get:
 *     summary: Lista progressos
 *     tags: [Progresso]
 *     responses:
 *       200:
 *         description: Lista de progressos
 */
router.get("/", listarProgressos);

/**
 * @swagger
 * /api/progresso/{id}:
 *   get:
 *     summary: Busca progresso por ID
 *     tags: [Progresso]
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
 *         description: Progresso encontrado
 */
router.get("/:id", buscarProgressoPorId);

/**
 * @swagger
 * /api/progresso:
 *   post:
 *     summary: Cria progresso
 *     tags: [Progresso]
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
 *               - aula_id
 *
 *             properties:
 *               aluno_id:
 *                 type: integer
 *                 example: 1
 *
 *               aula_id:
 *                 type: integer
 *                 example: 1
 *
 *               porcentagem:
 *                 type: number
 *                 example: 70
 *
 *               concluida:
 *                 type: boolean
 *                 example: true
 *
 *     responses:
 *       201:
 *         description: Progresso criado
 */
router.post("/", criarProgresso);

/**
 * @swagger
 * /api/progresso/{id}:
 *   put:
 *     summary: Atualiza progresso
 *     tags: [Progresso]
 *
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *
 *     responses:
 *       200:
 *         description: Progresso atualizado
 */
router.put("/:id", atualizarProgresso);

/**
 * @swagger
 * /api/progresso/{id}:
 *   delete:
 *     summary: Remove progresso
 *     tags: [Progresso]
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
 *         description: Progresso removido
 */
router.delete("/:id", deletarProgresso);

export default router;