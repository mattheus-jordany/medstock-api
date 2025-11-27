import { prisma } from "../lib/prisma.js"

import { ProductType } from "@prisma/client"

interface CreateProductRequest {
  name: string
  type: 'VACCINE' | 'MEDICINE' | 'PILL' | 'SUPPLY'
}

export class CreateProductService {
  async execute({ name, type }: CreateProductRequest) {
    
    const productAlreadyExists = await prisma.product.findUnique({
      where: { 
        name: name
      }
    })

    if (productAlreadyExists) {
      throw new Error("Product definition already exists.")
    }

    const productType = ProductType[type] 

    if (!productType) {
        throw new Error("Invalid product type.")
    }

    const product = await prisma.product.create({
      data: {
        name,
        type: productType
      }
    })

    return product
  }
}