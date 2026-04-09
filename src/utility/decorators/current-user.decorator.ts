import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { UserEntity } from 'src/users/entities/user.entity';
import { Request } from 'express';

export const CurrentUser = createParamDecorator(
  (data: never, ctx: ExecutionContext): UserEntity | null | undefined => {
    const request = ctx.switchToHttp().getRequest<Request>();
    return request.currentUser;
  },
);
