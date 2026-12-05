export type InvoiceStatus = 'unpaid' | 'paid';

export interface InvoiceItem {
  name: string;
  amount: number;
}

export interface BankTransfer {
  bankName: string;
  bankBin: string;
  accountNo: string;
  accountName: string;
  content: string;
  qrImageUrl: string;
}

export interface Invoice {
  id: number;
  childId: number;
  period: string;
  title: string;
  total: number;
  dueDate: string;
  status: InvoiceStatus;
  paidAt: string | null;
  note: string | null;
  items: InvoiceItem[];
  transfer: BankTransfer;
}
