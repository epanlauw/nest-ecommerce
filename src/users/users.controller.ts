import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { UserSignupDto } from './dto/user-signup.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { UserSignInDto } from './dto/user-signin.dto';
import { UserSignInResponseDto } from './dto/user-signin-response.dto';
import { CurrentUser } from 'src/utility/decorators/current-user.decorator';
import { UserEntity } from './entities/user.entity';
import { AuthenticationGuard } from 'src/utility/guards/authentication.guard';
import { AuthorizeGuard } from 'src/utility/guards/authorization.guard';
import { AuhtorizeRoles } from 'src/utility/decorators/authorize-roles.decorator';
import { Roles } from 'src/utility/common/user-roles.enum';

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

  @AuhtorizeRoles(Roles.ADMIN)
  @UseGuards(AuthenticationGuard, AuthorizeGuard)
  @Get('/all')
  async findAll(): Promise<UserEntity[]> {
    return this.usersService.findAll();
  }

  @UseGuards(AuthenticationGuard)
  @Get('me')
  getCurrentUser(
    @CurrentUser() currentUser: UserEntity | null,
  ): UserEntity | null {
    return currentUser;
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<UserEntity | null> {
    return await this.usersService.findOne(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}
