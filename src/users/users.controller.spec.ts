import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { UserSignupDto } from './dto/user-signup.dto';
import { UserSignInDto } from './dto/user-signin.dto';
import { UserEntity } from './entities/user.entity';

describe('UsersController', () => {
  let controller: UsersController;

  const mockUsersService = {
    signup: jest.fn(),
    signin: jest.fn(),
    accessToken: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('signup', () => {
    it('should call usersService.signup and return the result', async () => {
      const signupDto: UserSignupDto = {
        name: 'Test',
        email: 'test@example.com',
        password: 'password',
      };
      const expectedResult = { id: 1, name: 'Test', email: 'test@example.com' };
      mockUsersService.signup.mockResolvedValue(expectedResult);

      const result = await controller.signup(signupDto);

      expect(mockUsersService.signup).toHaveBeenCalledWith(signupDto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('signin', () => {
    it('should call usersService.signin and accessToken, then return both', async () => {
      const signinDto: UserSignInDto = {
        email: 'test@example.com',
        password: 'password',
      };
      const user = { id: 1, email: 'test@example.com' } as UserEntity;
      const token = 'mock-token';

      mockUsersService.signin.mockResolvedValue(user);
      mockUsersService.accessToken.mockReturnValue(token);

      const result = await controller.signin(signinDto);

      expect(mockUsersService.signin).toHaveBeenCalledWith(signinDto);
      expect(mockUsersService.accessToken).toHaveBeenCalledWith(user);
      expect(result).toEqual({ accessToken: token, user });
    });
  });

  describe('findAll', () => {
    it('should call usersService.findAll', async () => {
      const expectedResult = [{ id: 1 }] as UserEntity[];
      mockUsersService.findAll.mockResolvedValue(expectedResult);

      const result = await controller.findAll();

      expect(mockUsersService.findAll).toHaveBeenCalled();
      expect(result).toBe(expectedResult);
    });
  });

  describe('findOne', () => {
    it('should call usersService.findOne with numeric id', async () => {
      const id = '1';
      const expectedResult = { id: 1 } as UserEntity;
      mockUsersService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.findOne(id);

      expect(mockUsersService.findOne).toHaveBeenCalledWith(1);
      expect(result).toBe(expectedResult);
    });
  });

  describe('remove', () => {
    it('should call usersService.remove with numeric id', () => {
      const id = '1';
      const expectedResult = 'This action removes a #1 user';
      mockUsersService.remove.mockReturnValue(expectedResult);

      const result = controller.remove(id);

      expect(mockUsersService.remove).toHaveBeenCalledWith(1);
      expect(result).toBe(expectedResult);
    });
  });
});
