import { Controller, Get } from '@nestjs/common'

@Controller('api/client/example')
export class ExampleController {
  @Get('/')
  index() {
    return {}
  }
}
