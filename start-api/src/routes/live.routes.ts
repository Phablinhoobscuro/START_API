import { Router } from "express";

import {
  listarLives,
  buscarLivePorId,
  criarLive,
  iniciarLive,
  encerrarLive,
  deletarLive,
} from "../controllers/live.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Lives
 *   description: Aulas ao vivo
 */

/**
 * @swagger
 * /api/lives:
 *   get:
 *     summary: Lista lives
 *     tags: [Lives]
 *     responses:
 *       200:
 *         description: Lista de lives
 */
router.get("/", listarLives);

/**
 * @swagger
 * /api/lives/{id}:
 *   get:
 *     summary: Busca live por ID
 *     tags: [Lives]
 */
router.get("/:id", buscarLivePorId);

/**
 * @swagger
 * /api/lives:
 *   post:
 *     summary: Cria live
 *     tags: [Lives]
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *
 *             required:
 *               - aula_id
 *               - titulo
 *               - url_live
 *               - data_inicio
 *
 *             properties:
 *               aula_id:
 *                 type: integer
 *                 example: 1
 *
 *               titulo:
 *                 type: string
 *                 example: Live de Matemática
 *
 *               descricao:
 *                 type: string
 *                 example: Revisão para prova
 *
 *               url_live:
 *                 type: string
 *                 example: https://meet.google.com/abc
 *
 *               data_inicio:
 *                 type: string
 *                 example: 2026-05-20T19:00:00
 *
 *     responses:
 *       201:
 *         description: Live criada
 */
router.post("/", criarLive);

/**
 * @swagger
 * /api/lives/{id}/iniciar:
 *   put:
 *     summary: Inicia live
 *     tags: [Lives]
 */
router.put("/:id/iniciar", iniciarLive);

/**
 * @swagger
 * /api/lives/{id}/encerrar:
 *   put:
 *     summary: Encerra live
 *     tags: [Lives]
 */
router.put("/:id/encerrar", encerrarLive);

/**
 * @swagger
 * /api/lives/{id}:
 *   delete:
 *     summary: Remove live
 *     tags: [Lives]
 */
router.delete("/:id", deletarLive);

export default router;