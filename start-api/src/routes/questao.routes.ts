import { Router } from "express";

import {
  listarQuestoes,
  buscarQuestaoPorId,
  criarQuestao,
  atualizarQuestao,
  deletarQuestao,
} from "../controllers/questao.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Questões
 *   description: Gerenciamento de questões
 */

/**
 * @swagger
 * /api/questoes:
 *   get:
 *     summary: Lista questões
 *     tags: [Questões]
 *     responses:
 *       200:
 *         description: Lista de questões
 */
router.get("/", listarQuestoes);

/**
 * @swagger
 * /api/questoes/{id}:
 *   get:
 *     summary: Busca questão por ID
 *     tags: [Questões]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *
 *     responses:
 *       200:
 *         description: Questão encontrada
 */
router.get("/:id", buscarQuestaoPorId);

/**
 * @swagger
 * /api/questoes:
 *   post:
 *     summary: Cria questão
 *     tags: [Questões]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *
 *             required:
 *               - exercicio_id
 *               - pergunta
 *
 *             properties:
 *               exercicio_id:
 *                 type: integer
 *                 example: 1
 *
 *               pergunta:
 *                 type: string
 *                 example: Quanto é 2 + 2?
 *
 *               alternativa_a:
 *                 type: string
 *                 example: 3
 *
 *               alternativa_b:
 *                 type: string
 *                 example: 4
 *
 *               alternativa_c:
 *                 type: string
 *                 example: 5
 *
 *               alternativa_d:
 *                 type: string
 *                 example: 6
 *
 *               resposta_correta:
 *                 type: string
 *                 example: B
 *
 *     responses:
 *       201:
 *         description: Questão criada
 */
router.post("/", criarQuestao);

/**
 * @swagger
 * /api/questoes/{id}:
 *   put:
 *     summary: Atualiza questão
 *     tags: [Questões]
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
 *         description: Questão atualizada
 */
router.put("/:id", atualizarQuestao);

/**
 * @swagger
 * /api/questoes/{id}:
 *   delete:
 *     summary: Remove questão
 *     tags: [Questões]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *
 *     responses:
 *       200:
 *         description: Questão removida
 */
router.delete("/:id", deletarQuestao);

export default router;