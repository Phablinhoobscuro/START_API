import { Router } from "express";

import {
  listarExercicios,
  buscarExercicioPorId,
  criarExercicio,
  atualizarExercicio,
  deletarExercicio,
} from "../controllers/exercicio.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Exercícios
 *   description: Gerenciamento de exercícios
 */

/**
 * @swagger
 * /api/exercicios:
 *   get:
 *     summary: Lista exercícios
 *     tags: [Exercícios]
 *     responses:
 *       200:
 *         description: Lista de exercícios
 */
router.get("/", listarExercicios);

/**
 * @swagger
 * /api/exercicios/{id}:
 *   get:
 *     summary: Busca exercício por ID
 *     tags: [Exercícios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Exercício encontrado
 *       404:
 *         description: Exercício não encontrado
 */
router.get("/:id", buscarExercicioPorId);

/**
 * @swagger
 * /api/exercicios:
 *   post:
 *     summary: Cria exercício
 *     tags: [Exercícios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - aula_id
 *             properties:
 *               aula_id:
 *                 type: integer
 *                 example: 1
 *
 *               titulo:
 *                 type: string
 *                 example: Exercícios de Fração
 *
 *               descricao:
 *                 type: string
 *                 example: Resolva as questões abaixo
 *
 *               aproveitamento_minimo:
 *                 type: integer
 *                 example: 60
 *
 *     responses:
 *       201:
 *         description: Exercício criado
 */
router.post("/", criarExercicio);

/**
 * @swagger
 * /api/exercicios/{id}:
 *   put:
 *     summary: Atualiza exercício
 *     tags: [Exercícios]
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
 *               titulo:
 *                 type: string
 *
 *               descricao:
 *                 type: string
 *
 *               aproveitamento_minimo:
 *                 type: integer
 *
 *     responses:
 *       200:
 *         description: Exercício atualizado
 */
router.put("/:id", atualizarExercicio);

/**
 * @swagger
 * /api/exercicios/{id}:
 *   delete:
 *     summary: Remove exercício
 *     tags: [Exercícios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *
 *     responses:
 *       200:
 *         description: Exercício removido
 */
router.delete("/:id", deletarExercicio);

export default router;