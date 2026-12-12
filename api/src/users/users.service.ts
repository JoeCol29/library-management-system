import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(private prisma: PrismaService) {}

  async onModuleInit() {
    const email = 'librarian@library.com';
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (!existing) {
      const password = await bcrypt.hash('Librarian123!', 10);
      await this.prisma.user.create({
        data: {
          email,
          name: 'Head Librarian',
          password,
          role: 'LIBRARIAN',
        },
      });
    }
  }

  async getProfile(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }
}
