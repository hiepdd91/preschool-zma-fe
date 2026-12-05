import { toISODate, today, toMonthKey } from '@/lib/date';
import type { BankTransfer, Invoice, InvoiceItem } from './invoices.types';

const BANK = {
  bankName: 'Vietcombank',
  bankBin: '970436',
  accountNo: '0011004123456',
  accountName: 'TRUONG MAM NON HOA SEN',
};

// Ảnh QR theo chuẩn VietQR; khi có backend, backend trả sẵn dữ liệu này.
const transfer = (code: string, amount: number): BankTransfer => ({
  ...BANK,
  content: code,
  qrImageUrl:
    `https://img.vietqr.io/image/${BANK.bankBin}-${BANK.accountNo}-compact2.png` +
    `?amount=${amount}&addInfo=${encodeURIComponent(code)}&accountName=${encodeURIComponent(BANK.accountName)}`,
});

const invoice = (
  id: number,
  childId: number,
  monthOffset: number,
  items: InvoiceItem[],
  paid: boolean
): Invoice => {
  const now = today();
  const month = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
  const period = toMonthKey(month);
  const total = items.reduce((sum, i) => sum + i.amount, 0);
  const code = `HP${period.replace('-', '')}${String(id).padStart(4, '0')}`;
  return {
    id,
    childId,
    period,
    title: `Học phí tháng ${month.getMonth() + 1}/${month.getFullYear()}`,
    total,
    dueDate: toISODate(new Date(month.getFullYear(), month.getMonth(), 10)),
    status: paid ? 'paid' : 'unpaid',
    paidAt: paid ? new Date(month.getFullYear(), month.getMonth(), 6).toISOString() : null,
    note: null,
    items,
    transfer: transfer(code, total),
  };
};

const anItems: InvoiceItem[] = [
  { name: 'Học phí', amount: 3_500_000 },
  { name: 'Tiền ăn (22 ngày)', amount: 770_000 },
  { name: 'Năng khiếu vẽ', amount: 300_000 },
];
const ngocItems: InvoiceItem[] = [
  { name: 'Học phí', amount: 3_800_000 },
  { name: 'Tiền ăn (22 ngày)', amount: 770_000 },
];

export const invoicesMock: Invoice[] = [
  invoice(103, 1, 0, anItems, false),
  invoice(102, 1, -1, anItems, true),
  invoice(101, 1, -2, anItems, true),
  invoice(203, 2, 0, ngocItems, false),
  invoice(202, 2, -1, ngocItems, true),
];
