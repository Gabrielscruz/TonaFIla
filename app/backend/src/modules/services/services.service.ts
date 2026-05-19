import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/database/prisma.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';

@Injectable()
export class ServicesService {
  constructor(private prisma: PrismaService) {}

  async create(createServiceDto: CreateServiceDto) {
    return this.prisma.businessService.create({
      data: {
        ...createServiceDto,
        price: createServiceDto.price,
      },
    });
  }

  async findAllByBusiness(businessId: number) {
    return this.prisma.businessService.findMany({
      where: { businessId, isActive: true },
    });
  }

  async findOne(id: number) {
    return this.prisma.businessService.findUnique({
      where: { id },
    });
  }

  async update(id: number, updateServiceDto: UpdateServiceDto) {
    return this.prisma.businessService.update({
      where: { id },
      data: updateServiceDto,
    });
  }

  async remove(id: number) {
    return this.prisma.businessService.update({
      where: { id },
      data: { isActive: false },
    });
  }
}
