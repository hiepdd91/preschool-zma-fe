export type InvoiceStatus = 'unpaid' | 'partial' | 'paid';

/** charge là khoản phải thu; refund, discount, credit là số âm (hoàn, giảm, tiền thừa kỳ trước). */
export type InvoiceItemKind = 'charge' | 'refund' | 'discount' | 'credit';

export interface InvoiceItem {
  name: string;
  kind: InvoiceItemKind;
  amount: number;
  /** Cách tính, ví dụ "22 ngày học × 35.000đ". */
  note: string | null;
}

export interface InvoicePayment {
  paidOn: string;
  amount: number;
  method: 'transfer' | 'cash';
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
  paidAmount: number;
  remaining: number;
  dueDate: string;
  status: InvoiceStatus;
  isOverdue: boolean;
  paidAt: string | null;
  note: string | null;
  items: InvoiceItem[];
  payments: InvoicePayment[];
  /** null khi trường chưa nhập tài khoản ngân hàng hoặc đã đóng đủ. */
  transfer: BankTransfer | null;
}

export const isOpen = (invoice: Invoice): boolean =>
  invoice.status === 'unpaid' || invoice.status === 'partial';

export const statusOf = (
  invoice: Invoice
): { tone: 'success' | 'warning' | 'danger'; label: string } => {
  if (invoice.status === 'paid') return { tone: 'success', label: 'Đã đóng' };
  if (invoice.isOverdue) return { tone: 'danger', label: 'Quá hạn' };
  if (invoice.status === 'partial') return { tone: 'warning', label: 'Còn thiếu' };
  return { tone: 'warning', label: 'Chưa đóng' };
};
