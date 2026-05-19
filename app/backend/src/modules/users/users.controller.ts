import { Body, Controller, Get, Headers, Patch } from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  async getMe(@Headers('authorization') authHeader: string) {
    const userId = this.usersService.extractUserId(authHeader);
    return this.usersService.getMe(userId);
  }

  @Patch('me')
  async updateMe(
    @Headers('authorization') authHeader: string,
    @Body() payload: UpdateUserDto,
  ) {
    const userId = this.usersService.extractUserId(authHeader);
    return this.usersService.updateMe(userId, payload);
  }
}
