import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SpacesService implements OnModuleInit {
  constructor(private prisma: PrismaService) {}

  async onModuleInit() {
    const count = await this.prisma.space.count();
    if (count === 0) {
      await this.prisma.space.createMany({
        data: [
          { name: 'Quiet Study Pod A', capacity: 1 },
          { name: 'Group Discussion Room 1', capacity: 6 },
          { name: 'Multimedia Lab B', capacity: 4 },
        ],
      });
    }
  }

  findAll() {
    return this.prisma.space.findMany({ orderBy: { id: 'asc' } });
  }
}
