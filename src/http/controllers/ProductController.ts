import { FastifyRequest, FastifyReply } from "fastify"
import { z } from "zod"
import { CreateProductService } from "../../services/CreateProductService.js"

export async function create(request: FastifyRequest, reply: FastifyReply) {
  
  const createBodySchema = z.object({
    name: z.string().min(3),
    type: z.enum(['VACCINE', 'MEDICINE', 'PILL', 'SUPPLY'])
  })

  const { name, type } = createBodySchema.parse(request.body)

  try {
    const createProductService = new CreateProductService()
    
    await createProductService.execute({ name, type })

    return reply.status(201).send()

  } catch (err) {
    if (err instanceof Error) {
      return reply.status(409).send({ message: err.message })
    }
    return reply.status(500).send({ message: "Internal Server Error" })
  }
}