import { Router } from "express";
import {
  listarDisciplinas,
  criarDisciplina,
} from "../controllers/disciplina.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Disciplinas
 *   description: Gerenciamento de disciplinas
 */

/**
 * @swagger
 * /api/disciplinas:
 *   get:
 *     summary: Lista disciplinas
 *     tags: [Disciplinas]
 *     responses:
 *       200:
 *         description: Lista de disciplinas
 */
router.get("/", listarDisciplinas);

/**
 * @swagger
 * /api/disciplinas:
 *   post:
 *     summary: Cria disciplina
 *     tags: [Disciplinas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *                 example: Matemática
 *               descricao:
 *                 type: string
 *                 example: Disciplina de matemática básica
 *     responses:
 *       201:
 *         description: Disciplina criada com sucesso
 */
router.post("/", criarDisciplina);

export default router;