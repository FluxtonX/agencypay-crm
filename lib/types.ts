export type InvoiceStatus = 'Paid' | 'Overdue' | 'Partial' | 'Unpaid';
export type InvoiceType = 'Services' | 'Products';

export interface Invoice {
  id: number;
  invoiceNumber: string;
  status: InvoiceStatus;
  type: InvoiceType;
  created: string;
  expires: string;
  fullName: string;
  company: string;
  total: number;
  paymentDate: string | null;
  sent: number;
  views: number;
}

export interface StatCard {
  title: string;
  value: string;
  change: number;
  icon: string;
  color: string;
}

export interface DonutDataPoint {
  name: string;
  value: number;
  color: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
}
