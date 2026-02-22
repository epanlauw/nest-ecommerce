import { UserResponseDto } from './user-response.dto';

export class UserSignInResponseDto {
  accessToken: string;
  user: UserResponseDto;
}
