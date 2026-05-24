import { Router } from "express";

import {
  listarNotificacoes,
  buscarNotificacaoPorId,
  criarNotificacao,
  marcarComoLida,
  deletarNotificacao,
} from "../controllers/notificacao.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Notificações
 *   description: Sistema de notificações
 */

/**
 * @swagger
 * /api/notificacoes:
 *   get:
 *     summary: Lista notificações
 *     tags: [Notificações]
 *     responses:
 *       200:
 *         description: Lista de notificações
 */
router.get("/", listarNotificacoes);

/**
 * @swagger
 * /api/notificacoes/{id}:
 *   get:
 *     summary: Busca notificação por ID
 *     tags: [Notificações]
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
 *         description: Notificação encontrada
 */
router.get("/:id", buscarNotificacaoPorId);

/**
 * @swagger
 * /api/notificacoes:
 *   post:
 *     summary: Cria notificação
 *     tags: [Notificações]
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *
 *             required:
 *               - usuario_id
 *               - titulo
 *               - mensagem
 *
 *             properties:
 *               usuario_id:
 *                 type: integer
 *                 example: 1
 *
 *               titulo:
 *                 type: string
 *                 example: Nova aula disponível
 *
 *               mensagem:
 *                 type: string
 *                 example: A aula de matemática já foi liberada
 *
 *     responses:
 *       201:
 *         description: Notificação criada
 */
router.post("/", criarNotificacao);

/**
 * @swagger
 * /api/notificacoes/{id}/lida:
 *   put:
 *     summary: Marca notificação como lida
 *     tags: [Notificações]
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
 *         description: Notificação atualizada
 */
router.put("/:id/lida", marcarComoLida);

/**
 * @swagger
 * /api/notificacoes/{id}:
 *   delete:
 *     summary: Remove notificação
 *     tags: [Notificações]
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
 *         description: Notificação removida
 */
router.delete("/:id", deletarNotificacao);

export default router;