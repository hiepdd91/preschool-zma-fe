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
  paidAmount: number | 'all'
): Invoice => {
  const now = today();
  const month = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
  const period = toMonthKey(month);
  const total = items.reduce((sum, i) => sum + i.amount, 0);
  const paid = paidAmount === 'all' ? total : paidAmount;
  const remaining = Math.max(total - paid, 0);
  const code = `HP${String(id).padStart(6, '0')}`;
  const paidOn = toISODate(new Date(month.getFullYear(), month.getMonth(), 6));
  const dueDate = toISODate(new Date(month.getFullYear(), month.getMonth(), 10));
  return {
    id,
    childId,
    period,
    title: `Học phí tháng ${month.getMonth() + 1}/${month.getFullYear()}`,
    total,
    paidAmount: paid,
    remaining,
    dueDate,
    status: remaining === 0 ? 'paid' : paid > 0 ? 'partial' : 'unpaid',
    isOverdue: remaining > 0 && dueDate < toISODate(now),
    paidAt:
      remaining === 0 ? new Date(month.getFullYear(), month.getMonth(), 6).toISOString() : null,
    note: null,
    items,
    payments: paid > 0 ? [{ paidOn, amount: paid, method: 'transfer' }] : [],
    transfer: remaining > 0 ? transfer(code, remaining) : null,
  };
};

const anItems: InvoiceItem[] = [
  { name: 'Học phí', kind: 'charge', amount: 3_500_000, note: null },
  { name: 'Tiền ăn', kind: 'charge', amount: 770_000, note: '22 ngày học × 35.000đ' },
  { name: 'Năng khiếu vẽ', kind: 'charge', amount: 300_000, note: null },
  {
    name: 'Hoàn tiền ăn tháng trước',
    kind: 'refund',
    amount: -105_000,
    note: '3 ngày nghỉ × 35.000đ',
  },
];
const ngocItems: InvoiceItem[] = [
  { name: 'Học phí', kind: 'charge', amount: 3_800_000, note: null },
  { name: 'Tiền ăn', kind: 'charge', amount: 770_000, note: '22 ngày học × 35.000đ' },
  { name: 'Giảm anh chị em', kind: 'discount', amount: -380_000, note: '10% của Học phí' },
];

export const invoicesMock: Invoice[] = [
  invoice(103, 1, 0, anItems, 0),
  invoice(102, 1, -1, anItems, 'all'),
  invoice(101, 1, -2, anItems, 'all'),
  invoice(203, 2, 0, ngocItems, 2_000_000),
  invoice(202, 2, -1, ngocItems, 'all'),
];
