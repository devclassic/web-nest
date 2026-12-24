import { NestFactory } from '@nestjs/core'
import { Logger } from '@nestjs/common'
import { NestExpressApplication } from '@nestjs/platform-express'
import cors from 'cors'
import { join } from 'path'
import { AppModule } from './app.module.js'

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule)

  app.use(cors())

  app.useStaticAssets(join(import.meta.dirname, '..', 'public'))

  const port = process.env.PORT ?? 3000
  await app.listen(port)

  Logger.log(`http://127.0.0.1:${port}`, 'Server')
}

await bootstrap()
