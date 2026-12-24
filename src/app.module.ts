import { Module } from '@nestjs/common'
import { KnexModule } from 'nestjs-knex'
import client from 'knex-node-sqlite'
import { ClientModule } from './client/client.module.js'

@Module({
  imports: [
    KnexModule.forRoot({
      config: {
        client,
        connection: {
          filename: 'data/data.db',
        },
      },
    }),
    ClientModule,
  ],
})
export class AppModule {}
