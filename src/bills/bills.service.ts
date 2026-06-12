/*
https://docs.nestjs.com/providers#services
*/

import { Injectable, NotFoundException } from '@nestjs/common';

export interface Bill {
  Billerid: number;
  type: 'electricity' | 'water' | 'gas' | 'internet';
  provider: string;
  amount: number;
  dueDate: string;
  status: 'pending' | 'paid';
  accountNumber: string;
}

@Injectable()
export class BillsService {
  private userId: number = 0; // Store userId for later use if needed
  private bills: Bill[] = [
    {
      Billerid: 1,
      type: 'electricity',
      provider: 'City Power',
      amount: 89.5,
      dueDate: '2026-06-25',
      status: 'pending',
      accountNumber: 'ELEC-12345',
    },
    {
      Billerid: 2,
      type: 'water',
      provider: 'Water Works',
      amount: 45.2,
      dueDate: '2026-06-28',
      status: 'pending',
      accountNumber: 'WTR-67890',
    },
    {
      Billerid: 3,
      type: 'internet',
      provider: 'FastNet',
      amount: 65.0,
      dueDate: '2026-06-30',
      status: 'pending',
      accountNumber: 'NET-11223',
    },
  ];

  getUserBills(userId: number): Bill[] {
    this.userId = userId; // Store userId for later use if needed
    return this.bills.filter((b) => b.status === 'pending');
  }

  getAllBills(userId: number): Bill[] {
    this.userId = userId; // Store userId for later use if needed
    return this.bills;
  }

  getBillById(Billerid: number): Bill {
    const bill = this.bills.find((b) => b.Billerid === Billerid);
    if (!bill) throw new NotFoundException('Bill not found');
    return bill;
  }

  payBill(Billerid: number): Bill {
    const bill = this.getBillById(Billerid);
    if (bill.status === 'paid') {
      throw new Error('Bill already paid');
    }
    bill.status = 'paid';
    return bill;
  }

  getPaymentHistory(userId: number): Bill[] {
    this.userId = userId; // Store userId for later use if needed
    return this.bills.filter((b) => b.status === 'paid');
  }
}
