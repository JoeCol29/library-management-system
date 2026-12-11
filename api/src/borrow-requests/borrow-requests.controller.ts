import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('borrow-requests')
@UseGuards(JwtAuthGuard)
export class BorrowRequestsController {
  constructor(private readonly borrowRequestsService: BorrowRequestsService) {}

  @Post()
  create(@Req() req: any, @Body() dto: CreateBorrowRequestDto) {
    const userId = Number(req.user.userId ?? req.user.id ?? req.user.sub);
    return this.borrowRequestsService.create(userId, dto);
  }

  @Get('my')
  findMine(@Req() req: any) {
    const userId = Number(req.user.userId ?? req.user.id ?? req.user.sub);
    return this.borrowRequestsService.findForUser(userId);
  }

  @Get()
  @UseGuards(RolesGuard)
  @Roles('LIBRARIAN')
  findAllAdmin() {
    return this.borrowRequestsService.findAllAdmin();
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles('LIBRARIAN')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { status: BorrowStatus; ratePerDay?: number },
  ) {
    return this.borrowRequestsService.updateStatus(id, body.status, body.ratePerDay);
  }
}
