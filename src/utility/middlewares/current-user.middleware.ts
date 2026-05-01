import { Injectable, NestMiddleware } from '@nestjs/common';
import { isArray } from 'class-validator';
import { NextFunction, Request, Response } from 'express';
import { JwtPayload, verify } from 'jsonwebtoken';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class CurrentUserMiddleware implements NestMiddleware {
  constructor(private readonly userService: UsersService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization || req.headers.Authorization;

    // 1. Guard clause for missing or malformed headers
    if (
      !authHeader ||
      isArray(authHeader) ||
      !authHeader.startsWith('Bearer ')
    ) {
      req.currentUser = null;
      return next();
    }

    try {
      const secret = process.env.ACCESS_TOKEN_SECRET_KEY;
      if (!secret) throw new Error('ACCESS_TOKEN_SECRET_KEY is not defined');

      const token = authHeader.split(' ')[1];
      const payload = verify(token, secret) as JwtPayload;

      // Check if id exists and is a valid number/string
      if (!payload.id || isNaN(+payload.id)) {
        req.currentUser = null;
        return next();
      }

      // 2. Fetch user and attach to request
      const user = await this.userService.findOne(+payload.id);

      if (user && user.tokenVersion !== payload.tokenVersion) {
        req.currentUser = null;
        return next();
      }

      req.currentUser = user || null;
    } catch (error) {
      console.error(error);
      req.currentUser = null;
    }
    return next();
  }
}
