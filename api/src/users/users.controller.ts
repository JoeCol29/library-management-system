import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  getProfile(@Req() req: any) {
    // Supports either req.user.userId or req.user.id depending on JwtStrategy
    const id = req.user.userId ?? req.user.id ?? req.user.sub;
    return this.usersService.getProfile(Number(id));
  }
}
