import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/database/prisma.service';

@Injectable()
export class AvailabilityService {
  constructor(private prisma: PrismaService) {}

  async findByBusiness(businessId: number) {
    return this.prisma.businessAvailability.findMany({
      where: { businessId },
      orderBy: { dayOfWeek: 'asc' },
    });
  }

  async updateSchedule(businessId: number, schedule: any[]) {
    // Basic implementation: delete existing and recreate or upsert
    // For simplicity, we'll perform a transaction
    return this.prisma.$transaction(
      schedule.map((item) =>
        this.prisma.businessAvailability.upsert({
          where: {
            businessId_dayOfWeek: {
              businessId,
              dayOfWeek: item.dayOfWeek,
            },
          },
          update: {
            openTime: item.openTime,
            closeTime: item.closeTime,
            isOpen: item.isOpen,
          },
          create: {
            businessId,
            dayOfWeek: item.dayOfWeek,
            openTime: item.openTime,
            closeTime: item.closeTime,
            isOpen: item.isOpen,
          },
        }),
      ),
    );
  }
}
