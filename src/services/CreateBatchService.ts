import { prisma } from "../lib/prisma.js"

interface CreateBatchRequest {
  productId: string
  code: string
  expirationDate: Date
  quantity: number
}

export class CreateBatchService {
  async execute({ productId, code, expirationDate, quantity }: CreateBatchRequest) {
    
    const product = await prisma.product.findUnique({
      where: { id: productId }
    })

    if (!product) {
      throw new Error("Product not found.")
    }

    const batchAlreadyExists = await prisma.batch.findFirst({
      where: {
        productId: productId,
        code: code
      }
    })

    if (batchAlreadyExists) {
      throw new Error("This batch code already exists for this product.")
    }

    const batch = await prisma.batch.create({
      data: {
        code,
        expirationDate,
        quantity,
        productId
      }
    })

    return batch
  }
}