import { Roles } from 'src/utility/common/user-roles.enum';
import { Timestamp } from 'typeorm/browser';

export class UserResponseDto {
  id: number;
  name: string;
  email: string;
  roles: Roles[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
