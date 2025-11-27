import { FastifyInstance } from "fastify"
import { create as createProduct } from "../controllers/ProductController.js"
import { create as createBatch } from "../controllers/BatchController.js"     

export async function productRoutes(app: FastifyInstance) {

  app.post('/products', createProduct)
  
  app.post('/products/:productId/batches', createBatch)
}