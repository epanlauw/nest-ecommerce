import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthorizeGuard } from './authorization.guard';

describe('AuthorizeGuard', () => {
  let guard: AuthorizeGuard;
  let reflector: Reflector;

  beforeEach(() => {
    reflector = new Reflector();
    guard = new AuthorizeGuard(reflector);
  });

  it('should be defined', () => {
    expect(guard).toBeDefined();
  });

  it('should return true if no roles are defined', () => {
    jest.spyOn(reflector, 'get').mockReturnValue(undefined);
    const context = {
      getHandler: jest.fn(),
      switchToHttp: jest.fn(),
    } as unknown as ExecutionContext;

    expect(guard.canActivate(context)).toBe(true);
  });

  it('should return true if user has allowed role', () => {
    const allowedRoles = ['admin'];
    jest.spyOn(reflector, 'get').mockReturnValue(allowedRoles);

    const request = {
      currentUser: {
        roles: ['admin', 'user'],
      },
    };

    const context = {
      getHandler: jest.fn(),
      switchToHttp: jest.fn().mockReturnValue({
        getRequest: jest.fn().mockReturnValue(request),
      }),
    } as unknown as ExecutionContext;

    expect(guard.canActivate(context)).toBe(true);
  });

  it('should throw UnauthorizedException if user does not have allowed role', () => {
    const allowedRoles = ['admin'];
    jest.spyOn(reflector, 'get').mockReturnValue(allowedRoles);

    const request = {
      currentUser: {
        roles: ['user'],
      },
    };

    const context = {
      getHandler: jest.fn(),
      switchToHttp: jest.fn().mockReturnValue({
        getRequest: jest.fn().mockReturnValue(request),
      }),
    } as unknown as ExecutionContext;

    expect(() => guard.canActivate(context)).toThrow(UnauthorizedException);
  });

  it('should throw UnauthorizedException if currentUser is missing', () => {
    const allowedRoles = ['admin'];
    jest.spyOn(reflector, 'get').mockReturnValue(allowedRoles);

    const request = {
      currentUser: undefined,
    };

    const context = {
      getHandler: jest.fn(),
      switchToHttp: jest.fn().mockReturnValue({
        getRequest: jest.fn().mockReturnValue(request),
      }),
    } as unknown as ExecutionContext;

    expect(() => guard.canActivate(context)).toThrow();
  });
});
