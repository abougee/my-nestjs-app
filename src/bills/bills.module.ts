/*
https://docs.nestjs.com/modules
*/

import { Module } from '@nestjs/common';
import { BillsService } from './bills.service';

@Module({
  imports: [],
  controllers: [],
  providers: [BillsService],
  exports: [BillsService],
})
export class BillsModule {}
