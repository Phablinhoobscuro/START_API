import { Router } from "express";
import { permitir } from "../middleware/permissao.middleware";

import {
  listarAulas,
  buscarAulaPorId,
  criarAula,
  atualizarAula,
  deletarAula,
} from "../controllers/aula.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Aulas
 *   description: Gerenciamento de aulas
 */

/**
 * @swagger
 * /api/aulas:
 *   get:
 *     summary: Lista todas as aulas
 *     tags: [Aulas]
 *     responses:
 *       200:
 *         description: Lista de aulas
 */
router.get("/", listarAulas);

/**
 * @swagger
 * /api/aulas/{id}:
 *   get:
 *     summary: Busca aula por ID
 *     tags: [Aulas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da aula
 *     responses:
 *       200:
 *         description: Aula encontrada
 *       404:
 *         description: Aula não encontrada
 */
router.get("/:id", buscarAulaPorId);

/**
 * @swagger
 * /api/aulas:
 *   post:
 *     summary: Cria nova aula
 *     tags: [Aulas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - disciplina_id
 *               - professor_id
 *               - titulo
 *               - ordem
 *             properties:
 *               disciplina_id:
 *                 type: integer
 *                 example: 1
 *
 *               professor_id:
 *                 type: integer
 *                 example: 2
 *
 *               titulo:
 *                 type: string
 *                 example: Introdução à Matemática
 *
 *               descricao:
 *                 type: string
 *                 example: Aula introdutória sobre matemática básica
 *
 *               ordem:
 *                 type: integer
 *                 example: 1
 *
 *               liberada:
 *                 type: boolean
 *                 example: true
 *
 *     responses:
 *       201:
 *         description: Aula criada com sucesso
 *
 *       400:
 *         description: Dados inválidos
 *
 *       404:
 *         description: Professor ou disciplina não encontrados
 */
router.post("/", criarAula);

/**
 * @swagger
 * /api/aulas/{id}:
 *   put:
 *     summary: Atualiza uma aula
 *     tags: [Aulas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da aula
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *                 example: Aula Atualizada
 *
 *               descricao:
 *                 type: string
 *                 example: Nova descrição
 *
 *               ordem:
 *                 type: integer
 *                 example: 2
 *
 *               liberada:
 *                 type: boolean
 *                 example: false
 *
 *     responses:
 *       200:
 *         description: Aula atualizada com sucesso
 *
 *       404:
 *         description: Aula não encontrada
 */
router.put("/:id", atualizarAula);

/**
 * @swagger
 * /api/aulas/{id}:
 *   delete:
 *     summary: Remove uma aula
 *     tags: [Aulas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da aula
 *
 *     responses:
 *       200:
 *         description: Aula removida com sucesso
 *
 *       404:
 *         description: Aula não encontrada
 */
router.delete("/:id", deletarAula);

export default router;