import fastify from 'fastify' 
import { productRoutes } from './http/routes/product.routes.js'
import { importRoutes } from './http/routes/import.routes.js'

const app = fastify()

app.register(productRoutes)

app.register(importRoutes)

app.listen({ port: 3333 }).then(() => {
  console.log('Servidor HTTP rodando em http://localhost:3333')
})