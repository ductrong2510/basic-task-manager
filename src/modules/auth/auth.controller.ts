import { Body, Controller, Post, UsePipes } from '@nestjs/common'
import { AuthService } from './auth.service'
import { LoginReqDto, LoginResDto, RegisterReqDto, RegisterResDto } from './auth.schema'
import { Public } from 'src/common/decorators/public.decorator'
import { ZodSerializerDto } from 'nestjs-zod'

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @Public()
  @ZodSerializerDto(RegisterResDto)
  register(@Body() body: RegisterReqDto) {
    return this.authService.register(body)
  }

  @Post('login')
  @Public()
  @ZodSerializerDto(LoginResDto)
  login(@Body() body: LoginReqDto) {
    return this.authService.login(body)
  }
}
