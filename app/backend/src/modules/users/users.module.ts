import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { UploadsController } from './uploads.controller';

@Module({
  controllers: [UsersController, UploadsController],
  providers: [UsersService],
})
export class UsersModule {}
