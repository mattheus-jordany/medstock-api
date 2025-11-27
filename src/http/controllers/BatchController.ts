import { FastifyRequest, FastifyReply } from "fastify"
import { z } from "zod"
import { CreateBatchService } from "../../services/CreateBatchService.js"

export async function create(request: FastifyRequest, reply: FastifyReply) {
  
  const paramsSchema = z.object({
    productId: z.uuid()
  })

  const bodySchema = z.object({
    code: z.string(),
    quantity: z.number().int().positive(),
    expirationDate: z.coerce.date()
  })

  const { productId } = paramsSchema.parse(request.params)
  const { code, quantity, expirationDate } = bodySchema.parse(request.body)

  try {
    const createBatchService = new CreateBatchService()
    
    await createBatchService.execute({
      productId,
      code,
      quantity,
      expirationDate
    })

    return reply.status(201).send()

  } catch (err) {
    if (err instanceof Error) {
      return reply.status(400).send({ message: err.message })
    }
    return reply.status(500).send({ message: "Internal Server Error" })
  }
}