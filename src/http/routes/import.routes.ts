import { FastifyInstance } from "fastify"
import { handle } from "../controllers/ImportController.js"

export async function importRoutes(app: FastifyInstance) {
  app.post('/import', handle)
}