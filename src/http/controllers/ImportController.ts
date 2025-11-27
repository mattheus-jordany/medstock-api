import { FastifyRequest, FastifyReply } from "fastify"
import { z } from "zod"
import { ImportInventoryService } from "../../services/ImportInventoryService.js"

export async function handle(request: FastifyRequest, reply: FastifyReply) {
  
  const bodySchema = z.object({
    xml: z.string()
  })

  const { xml } = bodySchema.parse(request.body)

  try {
    const importService = new ImportInventoryService()
    
    const result = await importService.execute({ xmlContent: xml })

    return reply.status(200).send(result)

  } catch (err) {
    if (err instanceof Error) {
      return reply.status(400).send({ message: err.message })
    }
    return reply.status(500).send({ message: "Internal Server Error" })
  }
}