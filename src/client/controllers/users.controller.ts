import { Controller, Get } from '@nestjs/common'
import { InjectKnex, type Knex } from 'nestjs-knex'
import fse from 'fs-extra'
import { join } from 'path'
import { result } from '../../common/utils.js'

@Controller('api/client/users')
export class UsersController {
  constructor(@InjectKnex() private knex: Knex) {}

  @Get('/')
  async index() {
    const users = await this.knex.table('users').orderBy('id', 'desc')
    return result(200, '获取用户成功', users)
  }

  @Get('/add')
  async add() {
    await this.knex.table('users').insert({ name: 'whr001', age: 35 })
    return result(200, '添加用户成功')
  }

  @Get('/init')
  async init() {
    await fse.mkdirs(join(process.cwd(), 'data'))
    await this.knex.migrate.latest()
    return result(200, '初始化数据库成功')
  }
}
