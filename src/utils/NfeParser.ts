import { XMLParser } from "fast-xml-parser"

export interface ParsedItem {
  name: string
  ean: string
  batchCode: string
  quantity: number
  expirationDate: Date
}

export class NfeParser {
  private parser: XMLParser

  constructor() {
    this.parser = new XMLParser({
      ignoreAttributes: false,

      isArray: (tagName) => {
        return ['det', 'rastro'].indexOf(tagName) !== -1
      }
    })
  }

  execute(xmlContent: string): ParsedItem[] {
    const jsonObj = this.parser.parse(xmlContent)

    const nfeProc = jsonObj.nfeProc || jsonObj.NFe
    
    if (!nfeProc || !nfeProc.infNFe || !nfeProc.infNFe.det) {
      throw new Error("Invalid XML: Could not find products section.")
    }

    const productsRaw = nfeProc.infNFe.det
    const parsedItems: ParsedItem[] = []

    for (const item of productsRaw) {
      const prod = item.prod
      
      if (!prod.rastro || prod.rastro.length === 0) {
        continue 
      }

      const rastro = prod.rastro[0]

      parsedItems.push({
        name: prod.xProd,
        ean: prod.cEAN,
        batchCode: rastro.nLote,
        quantity: Number(rastro.qLote),
        expirationDate: new Date(rastro.dVal)
      })
    }

    return parsedItems
  }
}