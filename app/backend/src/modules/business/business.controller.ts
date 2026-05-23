import { Controller, Get, Post, Body, Patch, Headers, UseGuards } from '@nestjs/common';
import { BusinessService } from './business.service';
import { CreateBusinessDto } from './dto/create-business.dto';
import { UpdateBusinessDto } from './dto/update-business.dto';

@Controller('business')
export class BusinessController {
  constructor(private readonly businessService: BusinessService) {}

  @Post()
  create(@Headers('authorization') authHeader: string, @Body() createBusinessDto: CreateBusinessDto) {
    const userId = this.businessService.extractUserId(authHeader);
    return this.businessService.create(userId, createBusinessDto);
  }

  @Get('me')
  findMyBusiness(@Headers('authorization') authHeader: string) {
    const userId = this.businessService.extractUserId(authHeader);
    return this.businessService.findMyBusiness(userId);
  }

  @Patch('me')
  updateMyBusiness(
    @Headers('authorization') authHeader: string,
    @Body() updateBusinessDto: UpdateBusinessDto,
  ) {
    const userId = this.businessService.extractUserId(authHeader);
    return this.businessService.updateMyBusiness(userId, updateBusinessDto);
  }
}
