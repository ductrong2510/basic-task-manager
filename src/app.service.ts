import { Injectable, UnauthorizedException } from '@nestjs/common'

@Injectable()
export class AppService {
  getHello() {
    // console.log('Lỗi', new UnauthorizedException('demo'))
    // return 'Hello World!'
    return new UnauthorizedException('demo')
  }
}
