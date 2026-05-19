import { Controller, Get, Body, Patch, Param, Post } from '@nestjs/common';
import { AvailabilityService } from './availability.service';

@Controller('availability')
export class AvailabilityController {
  constructor(private readonly availabilityService: AvailabilityService) {}

  @Get('business/:businessId')
  findAll(@Param('businessId') businessId: string) {
    return this.availabilityService.findByBusiness(+businessId);
  }

  @Patch('business/:businessId')
  update(
    @Param('businessId') businessId: string,
    @Body() schedule: any[],
  ) {
    return this.availabilityService.updateSchedule(+businessId, schedule);
  }
}
