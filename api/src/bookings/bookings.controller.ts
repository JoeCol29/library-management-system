import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('bookings')
@UseGuards(JwtAuthGuard)
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  create(@Req() req: any, @Body() body: any) {
    const userId = Number(req.user.userId ?? req.user.id ?? req.user.sub);
    return this.bookingsService.create(userId, body);
  }

  @Get()
  findMine(@Req() req: any) {
    const userId = Number(req.user.userId ?? req.user.id ?? req.user.sub);
    return this.bookingsService.findForUser(userId);
  }

  @Delete(':id')
  cancel(@Req() req: any, @Param('id', ParseIntPipe) id: number) {
    const userId = Number(req.user.userId ?? req.user.id ?? req.user.sub);
    return this.bookingsService.cancel(userId, id);
  }
}
