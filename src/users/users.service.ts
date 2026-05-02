import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { Repository } from 'typeorm';
import { UserSignupDto } from './dto/user-signup.dto';
import { compare, hash } from 'bcrypt';
import { UserResponseDto } from './dto/user-response.dto';
import { UserSignInDto } from './dto/user-signin.dto';
import { sign } from 'jsonwebtoken';
import { StringValue } from 'ms';
import { randomUUID } from 'crypto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async signup(userSignUpDto: UserSignupDto): Promise<UserResponseDto> {
    const existingUser = await this.findUserByEmail(userSignUpDto.email);
    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    const hashedPassword = await hash(userSignUpDto.password, 10);

    let user = this.userRepository.create({
      ...userSignUpDto,
      password: hashedPassword,
    });
    user = await this.userRepository.save(user);
    const { password, ...userWithoutPassword } = user;
    void password; // mark as intentionally unused
    return userWithoutPassword as UserResponseDto;
  }

  async signin(userSignInDto: UserSignInDto): Promise<UserEntity> {
    const existingUser = await this.findUserByEmail(userSignInDto.email);
    if (!existingUser) {
      throw new BadRequestException('Invalid credentials');
    }

    const isPasswordValid = await compare(
      userSignInDto.password,
      existingUser.password,
    );
    if (!isPasswordValid) {
      throw new BadRequestException('Invalid credentials');
    }

    existingUser.tokenVersion = randomUUID();
    await this.userRepository.save(existingUser);

    return existingUser;
  }

  accessToken(user: UserEntity): string {
    const secret = process.env.ACCESS_TOKEN_SECRET_KEY;
    if (!secret) {
      throw new Error('ACCESS_TOKEN_SECRET_KEY is not set');
    }

    const expiresIn =
      (process.env.ACCESS_TOKEN_EXPIRE_TIME as StringValue) ?? '1h';

    return sign(
      { id: user.id, email: user.email, tokenVersion: user.tokenVersion },
      secret,
      { expiresIn },
    );
  }

  async findAll(): Promise<UserEntity[]> {
    return await this.userRepository.find();
  }

  async findOne(id: number): Promise<UserEntity | null> {
    return await this.userRepository.findOneBy({ id });
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }

  async findUserByEmail(email: string): Promise<UserEntity | null> {
    return await this.userRepository.findOneBy({ email });
  }
}
