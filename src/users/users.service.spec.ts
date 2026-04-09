import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { BadRequestException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';

describe('UsersService', () => {
  let service: UsersService;

  const mockUserRepository = {
    create: jest.fn(),
    save: jest.fn(),
    findOneBy: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(UserEntity),
          useValue: mockUserRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('signup', () => {
    const signupDto = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
    };

    it('should successfully create a new user', async () => {
      mockUserRepository.findOneBy.mockResolvedValue(null);
      const hashedPassword = 'hashedPassword';
      jest.spyOn(bcrypt, 'hash').mockResolvedValue(hashedPassword as never);

      const userEntity = { ...signupDto, id: 1, password: hashedPassword };
      mockUserRepository.create.mockReturnValue(userEntity);
      mockUserRepository.save.mockResolvedValue(userEntity);

      const result = await service.signup(signupDto);

      expect(mockUserRepository.findOneBy).toHaveBeenCalledWith({
        email: signupDto.email,
      });
      expect(bcrypt.hash).toHaveBeenCalledWith(signupDto.password, 10);
      expect(mockUserRepository.create).toHaveBeenCalled();
      expect(mockUserRepository.save).toHaveBeenCalled();
      expect(result).not.toHaveProperty('password');
      expect(result.email).toBe(signupDto.email);
    });

    it('should throw BadRequestException if email already exists', async () => {
      mockUserRepository.findOneBy.mockResolvedValue({
        id: 1,
        email: signupDto.email,
      });

      await expect(service.signup(signupDto)).rejects.toThrow(
        BadRequestException,
      );
      expect(mockUserRepository.findOneBy).toHaveBeenCalledWith({
        email: signupDto.email,
      });
    });
  });

  describe('signin', () => {
    const signinDto = { email: 'test@example.com', password: 'password123' };
    const userEntity = {
      id: 1,
      email: 'test@example.com',
      password: 'hashedPassword',
    } as UserEntity;

    it('should return user if credentials are valid', async () => {
      mockUserRepository.findOneBy.mockResolvedValue(userEntity);
      jest.spyOn(bcrypt, 'compare').mockResolvedValue(true as never);

      const result = await service.signin(signinDto);

      expect(result).toEqual(userEntity);
    });

    it('should throw BadRequestException if user not found', async () => {
      mockUserRepository.findOneBy.mockResolvedValue(null);

      await expect(service.signin(signinDto)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('should throw BadRequestException if password is invalid', async () => {
      mockUserRepository.findOneBy.mockResolvedValue(userEntity);
      jest.spyOn(bcrypt, 'compare').mockResolvedValue(false as never);

      await expect(service.signin(signinDto)).rejects.toThrow(
        BadRequestException,
      );
    });
  });

  describe('accessToken', () => {
    const user = { id: 1, email: 'test@example.com' } as UserEntity;

    beforeEach(() => {
      process.env.ACCESS_TOKEN_SECRET_KEY = 'test-secret';
      process.env.ACCESS_TOKEN_EXPIRE_TIME = '1h';
    });

    it('should generate a JWT token', () => {
      const token = 'mocked-token';
      jest.spyOn(jwt, 'sign').mockReturnValue(token as any);

      const result = service.accessToken(user);

      expect(result).toBe(token);
      expect(jwt.sign).toHaveBeenCalled();
    });

    it('should throw error if secret is not set', () => {
      delete process.env.ACCESS_TOKEN_SECRET_KEY;

      expect(() => service.accessToken(user)).toThrow(
        'ACCESS_TOKEN_SECRET_KEY is not set',
      );
    });
  });

  describe('findAll', () => {
    it('should return placeholder string', () => {
      expect(service.findAll()).toBe('This action returns all users');
    });
  });

  describe('findOne', () => {
    it('should return placeholder string with id', () => {
      expect(service.findOne(1)).toBe('This action returns a #1 user');
    });
  });

  describe('remove', () => {
    it('should return placeholder string with id', () => {
      expect(service.remove(1)).toBe('This action removes a #1 user');
    });
  });
});
