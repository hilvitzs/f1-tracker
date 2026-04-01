import express from 'express'
import cors from 'cors'
import { ApolloServer } from '@apollo/server'
import { expressMiddleware } from '@as-integrations/express5'
import { readFileSync } from 'fs'
import { join } from 'path'
import { resolvers } from './resolvers'
import { prisma } from './db/client'

const typeDefs = readFileSync(
  join(__dirname, 'schema/schema.graphql'),
  'utf-8'
)

async function main() {
  const app = express()
  const server = new ApolloServer({ typeDefs, resolvers })

  await server.start()

  app.use(
    '/graphql',
    cors<cors.CorsRequest>(),
    express.json(),
    expressMiddleware(server, {
      context: async ({ req }) => ({ prisma, req }),
    })
  )

  app.listen(4000, () => {
    console.log('Server running at http://localhost:4000/graphql')
  })
}

main()