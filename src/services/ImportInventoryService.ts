import { prisma } from "../lib/prisma.js"
import { NfeParser } from "../utils/NfeParser.js"

interface ImportRequest {
  xmlContent: string
}
export class ImportInventoryService {
  async execute({ xmlContent }: ImportRequest) {
    const parser = new NfeParser()
    
    const items = parser.execute(xmlContent)
    
    let importedCount = 0;

    for (const item of items) {
      
      let product = await prisma.product.findUnique({
        where: { name: item.name }
      })

      if (!product) {
        product = await prisma.product.create({
          data: {
            name: item.name,
            type: 'MEDICINE' 
          }
        })
      }

      const batchExists = await prisma.batch.findFirst({
        where: {
          code: item.batchCode,
          productId: product.id
        }
      })

      if (!batchExists) {
        await prisma.batch.create({
          data: {
            code: item.batchCode,
            expirationDate: item.expirationDate,
            quantity: item.quantity,
            productId: product.id
          }
        })
        importedCount++
      }
    }

    return { 
      message: "Import finished", 
      totalItemsFound: items.length,
      newBatchesCreated: importedCount 
    }
  }
}