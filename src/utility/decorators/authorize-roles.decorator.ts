import { SetMetadata } from '@nestjs/common';

export const AuhtorizeRoles = (...roles: string[]) =>
  SetMetadata('allowedRoles', roles);
