import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Req,
  Param,
} from '@nestjs/common';
import { AuthService } from './auth/auth.service';
import { BillsService } from './bills/bills.service';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import type {UserRequestDTO, UserSessionDTO } from './users/user.service';

@Controller('MyNestJsApp')
export class AppController {
  constructor(
    private authService: AuthService,
    private billsService: BillsService,
  ) { }

  @Post('login')
  async login(@Body() body: UserRequestDTO) {
    const user = await this.authService.validateUser(body);
    if (!user) {
      return { error: 'Invalid credentials' };
    }
    return this.authService.login(user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('bills')
  getBills(@Req() req: UserSessionDTO) {
    return this.billsService.getUserBills(req.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('bills/all')
  getAllBills(@Req() req: UserSessionDTO) {
    return this.billsService.getAllBills(req.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('bills/pay/:id')
  payBill(@Param('id') billId: number) {
    return this.billsService.payBill(billId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('payment-history')
  getPaymentHistory(@Req() req: UserSessionDTO) {
    return this.billsService.getPaymentHistory(req.userId);
  }
}
