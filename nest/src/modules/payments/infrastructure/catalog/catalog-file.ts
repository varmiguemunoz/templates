import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { z } from 'zod'

const commonFields = {
  id: z.string(),
  name: z.string(),
  credits: z.number().int().positive(),
  lookupKey: z.string(),
}

const planSchema = z.object({ ...commonFields, kind: z.literal('plan'), interval: z.enum(['month', 'year', 'lifetime']) })
const packSchema = z.object({ ...commonFields, kind: z.literal('pack') })

const catalogFileSchema = z.object({
  products: z.array(z.discriminatedUnion('kind', [planSchema, packSchema])),
})

export type CatalogEntry = z.infer<typeof catalogFileSchema>['products'][number]

export function readCatalogFile(): CatalogEntry[] {
  const path = join(process.cwd(), 'catalog.json')
  const content = JSON.parse(readFileSync(path, 'utf8'))
  return catalogFileSchema.parse(content).products
}
