import { UserModule } from './users/user.module';
import { BillsModule } from './bills/bills.module';
import { AuthModule } from './auth/auth.module';
import { BillsService } from './bills/bills.service';
import { AuthService } from './auth/auth.service';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
        UserModule, BillsModule, AuthModule],
  controllers: [AppController],
  providers: [BillsService, AuthService, AppService],
})
export class AppModule {}
