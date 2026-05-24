import { Router } from "express";
import {
  listarUsuarios,
  criarUsuario,
} from "../controllers/usuario.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Usuários
 *   description: Gerenciamento de usuários
 */

/**
 * @swagger
 * /api/usuarios:
 *   get:
 *     summary: Lista usuários
 *     tags: [Usuários]
 *     responses:
 *       200:
 *         description: Lista de usuários
 */
router.get("/", listarUsuarios);

/**
 * @swagger
 * /api/usuarios:
 *   post:
 *     summary: Cria usuário
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *               - email
 *               - tipo_usuario
 *             properties:
 *               nome:
 *                 type: string
 *                 example: João Silva
 *               email:
 *                 type: string
 *                 example: joao@email.com
 *               senha:
 *                 type: string
 *                 example: 123456
 *               tipo_usuario:
 *                 type: string
 *                 enum:
 *                   - ALUNO
 *                   - PROFESSOR
 *                   - ADMIN
 *                 example: ALUNO
 *               aprovado:
 *                 type: boolean
 *                 example: true
 *               ativo:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Usuário criado com sucesso
 */
router.post("/", criarUsuario);

export default router;