import { Router } from "express";

import {
  listarResumos,
  buscarResumoPorId,
  criarResumo,
  atualizarResumo,
  deletarResumo,
} from "../controllers/resumo.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Resumos
 *   description: Gerenciamento de resumos
 */

/**
 * @swagger
 * /api/resumos:
 *   get:
 *     summary: Lista resumos
 *     tags: [Resumos]
 *     responses:
 *       200:
 *         description: Lista de resumos
 */
router.get("/", listarResumos);

/**
 * @swagger
 * /api/resumos/{id}:
 *   get:
 *     summary: Busca resumo por ID
 *     tags: [Resumos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Resumo encontrado
 *       404:
 *         description: Resumo não encontrado
 */
router.get("/:id", buscarResumoPorId);

/**
 * @swagger
 * /api/resumos:
 *   post:
 *     summary: Cria resumo
 *     tags: [Resumos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - aula_id
 *               - conteudo
 *             properties:
 *               aula_id:
 *                 type: integer
 *                 example: 1
 *
 *               conteudo:
 *                 type: string
 *                 example: Resumo da aula sobre matemática básica
 *
 *     responses:
 *       201:
 *         description: Resumo criado
 */
router.post("/", criarResumo);

/**
 * @swagger
 * /api/resumos/{id}:
 *   put:
 *     summary: Atualiza resumo
 *     tags: [Resumos]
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
 *             properties:
 *               conteudo:
 *                 type: string
 *
 *     responses:
 *       200:
 *         description: Resumo atualizado
 */
router.put("/:id", atualizarResumo);

/**
 * @swagger
 * /api/resumos/{id}:
 *   delete:
 *     summary: Remove resumo
 *     tags: [Resumos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *
 *     responses:
 *       200:
 *         description: Resumo removido
 */
router.delete("/:id", deletarResumo);

export default router;