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
import { CreateBookingDto } from './dto/create-booking.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('bookings')
@UseGuards(JwtAuthGuard)
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  create(@Req() req: any, @Body() dto: CreateBookingDto) {
    const userId = Number(req.user.userId ?? req.user.id ?? req.user.sub);
    return this.bookingsService.create(userId, dto);
  }

  @Get()
  findMine(@Req() req: any) {
    const userId = Number(req.user.userId ?? req.user.id ?? req.user.sub);
    return this.bookingsService.findForUser(userId);
  }

  @Get('admin')
  @UseGuards(RolesGuard)
  @Roles('LIBRARIAN')
  findAllAdmin() {
    return this.bookingsService.findAllAdmin();
  }

  @Delete(':id')
  cancel(@Req() req: any, @Param('id', ParseIntPipe) id: number) {
    const userId = Number(req.user.userId ?? req.user.id ?? req.user.sub);
    return this.bookingsService.cancel(userId, id);
  }
}
