import { Router } from "express";

import {
  listarVideos,
  buscarVideoPorId,
  criarVideo,
  atualizarVideo,
  deletarVideo,
} from "../controllers/video.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Vídeos
 *   description: Gerenciamento de vídeos
 */

/**
 * @swagger
 * /api/videos:
 *   get:
 *     summary: Lista vídeos
 *     tags: [Vídeos]
 *     responses:
 *       200:
 *         description: Lista de vídeos
 */
router.get("/", listarVideos);

/**
 * @swagger
 * /api/videos/{id}:
 *   get:
 *     summary: Busca vídeo por ID
 *     tags: [Vídeos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Vídeo encontrado
 *       404:
 *         description: Vídeo não encontrado
 */
router.get("/:id", buscarVideoPorId);

/**
 * @swagger
 * /api/videos:
 *   post:
 *     summary: Cria vídeo
 *     tags: [Vídeos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - aula_id
 *               - url_video
 *             properties:
 *               aula_id:
 *                 type: integer
 *                 example: 1
 *
 *               titulo:
 *                 type: string
 *                 example: Aula de Frações
 *
 *               url_video:
 *                 type: string
 *                 example: https://youtube.com/video
 *
 *               ao_vivo:
 *                 type: boolean
 *                 example: false
 *
 *               gravado:
 *                 type: boolean
 *                 example: true
 *
 *     responses:
 *       201:
 *         description: Vídeo criado
 */
router.post("/", criarVideo);

/**
 * @swagger
 * /api/videos/{id}:
 *   put:
 *     summary: Atualiza vídeo
 *     tags: [Vídeos]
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
 *               url_video:
 *                 type: string
 *               ao_vivo:
 *                 type: boolean
 *               gravado:
 *                 type: boolean
 *
 *     responses:
 *       200:
 *         description: Vídeo atualizado
 */
router.put("/:id", atualizarVideo);

/**
 * @swagger
 * /api/videos/{id}:
 *   delete:
 *     summary: Remove vídeo
 *     tags: [Vídeos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *
 *     responses:
 *       200:
 *         description: Vídeo removido
 */
router.delete("/:id", deletarVideo);

export default router;