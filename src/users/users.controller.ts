import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { UserSignupDto } from './dto/user-signup.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { UserSignInDto } from './dto/user-signin.dto';
import { UserSignInResponseDto } from './dto/user-signin-response.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('signup')
  async signup(@Body() userSignUpDto: UserSignupDto): Promise<UserResponseDto> {
    return await this.usersService.signup(userSignUpDto);
  }
  @Post('signin')
  async signin(
    @Body() userSignInDto: UserSignInDto,
  ): Promise<UserSignInResponseDto> {
    const user = await this.usersService.signin(userSignInDto);
    const accessToken = this.usersService.accessToken(user);

    return { accessToken, user };
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}
