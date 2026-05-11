import { Invoice, DonutDataPoint } from './types';

export const mockInvoices: Invoice[] = [
  { id: 1, invoiceNumber: '0016', status: 'Paid', type: 'Services', created: '2024-05-01', expires: '2024-06-19', fullName: 'Sam Engel', company: '', total: 406.80, paymentDate: '2024-06-06', sent: 1, views: 5 },
  { id: 2, invoiceNumber: '0015', status: 'Overdue', type: 'Services', created: '2024-05-01', expires: '2024-06-01', fullName: 'Jack Anderson', company: '', total: 507.48, paymentDate: null, sent: 1, views: 0 },
  { id: 3, invoiceNumber: '0014', status: 'Partial', type: 'Products', created: '2024-05-05', expires: '2024-06-19', fullName: 'James Martin', company: '', total: 406.80, paymentDate: '2024-06-05', sent: 1, views: 0 },
  { id: 4, invoiceNumber: '0013', status: 'Unpaid', type: 'Services', created: '2024-05-05', expires: '2024-06-19', fullName: 'Sam Engel', company: '', total: 1017.00, paymentDate: null, sent: 1, views: 2 },
  { id: 5, invoiceNumber: '0012', status: 'Unpaid', type: 'Services', created: '2024-05-01', expires: '2024-06-19', fullName: 'Jack Anderson', company: '', total: 152.55, paymentDate: null, sent: 1, views: 0 },
  { id: 6, invoiceNumber: '0011', status: 'Partial', type: 'Services', created: '2024-05-05', expires: '2024-06-19', fullName: 'Seth Thomas', company: 'The New York Bagel Company', total: 152.55, paymentDate: '2024-06-05', sent: 0, views: 0 },
  { id: 7, invoiceNumber: '0010', status: 'Paid', type: 'Products', created: '2024-05-05', expires: '2024-06-19', fullName: 'Terry Andrews', company: '', total: 1270.23, paymentDate: '2024-06-05', sent: 0, views: 0 },
  { id: 8, invoiceNumber: '0009', status: 'Paid', type: 'Products', created: '2024-05-05', expires: '2024-06-19', fullName: 'Sam Engel', company: '', total: 37.28, paymentDate: '2024-06-05', sent: 0, views: 0 },
  { id: 9, invoiceNumber: '0008', status: 'Paid', type: 'Services', created: '2024-05-05', expires: '2024-06-19', fullName: 'Jack Anderson', company: '', total: 406.80, paymentDate: '2024-06-05', sent: 0, views: 0 },
  { id: 10, invoiceNumber: '0007', status: 'Paid', type: 'Services', created: '2024-05-05', expires: '2024-06-19', fullName: 'Paul Robins', company: 'University of Miami', total: 152.55, paymentDate: '2024-06-05', sent: 0, views: 0 },
  { id: 11, invoiceNumber: '0006', status: 'Paid', type: 'Services', created: '2024-05-05', expires: '2024-06-19', fullName: 'James Martin', company: '', total: 101.70, paymentDate: '2024-06-05', sent: 0, views: 0 },
  { id: 12, invoiceNumber: '0005', status: 'Paid', type: 'Products', created: '2024-05-05', expires: '2024-06-19', fullName: 'Seth Thomas', company: 'The New York Bagel Company', total: 406.80, paymentDate: '2024-06-05', sent: 0, views: 0 },
  { id: 13, invoiceNumber: '0004', status: 'Paid', type: 'Products', created: '2024-05-05', expires: '2024-06-19', fullName: 'Jack Weitz', company: 'Weitz & Associates', total: 1219.38, paymentDate: '2024-06-05', sent: 0, views: 0 },
  { id: 14, invoiceNumber: '0003', status: 'Unpaid', type: 'Products', created: '2024-05-05', expires: '2024-06-19', fullName: 'David Sandler', company: '', total: 100.68, paymentDate: null, sent: 0, views: 0 },
  { id: 15, invoiceNumber: '0002', status: 'Paid', type: 'Services', created: '2024-04-28', expires: '2024-06-11', fullName: 'Joseph Weitz', company: '', total: 1017.00, paymentDate: '2024-06-05', sent: 1, views: 0 },
  { id: 16, invoiceNumber: '0001', status: 'Paid', type: 'Products', created: '2024-04-20', expires: '2024-05-30', fullName: 'Maria Santos', company: 'Santos Corp', total: 2540.00, paymentDate: '2024-05-25', sent: 2, views: 3 },
  { id: 17, invoiceNumber: '0017', status: 'Overdue', type: 'Products', created: '2024-06-01', expires: '2024-06-15', fullName: 'Alex Rivera', company: 'Rivera LLC', total: 890.50, paymentDate: null, sent: 1, views: 1 },
  { id: 18, invoiceNumber: '0018', status: 'Partial', type: 'Services', created: '2024-06-03', expires: '2024-07-01', fullName: 'Sophie Brown', company: 'Brown Design', total: 3200.00, paymentDate: null, sent: 1, views: 4 },
  { id: 19, invoiceNumber: '0019', status: 'Paid', type: 'Services', created: '2024-06-05', expires: '2024-07-05', fullName: 'Chris Lee', company: 'Lee & Partners', total: 750.00, paymentDate: '2024-06-20', sent: 1, views: 2 },
  { id: 20, invoiceNumber: '0020', status: 'Unpaid', type: 'Products', created: '2024-06-08', expires: '2024-07-08', fullName: 'Nina Patel', company: 'Patel Enterprises', total: 4100.75, paymentDate: null, sent: 0, views: 0 },
];

export const paymentsDonutData: DonutDataPoint[] = [
  { name: 'Received', value: 5254.49, color: '#6366F1' },
  { name: 'Outstanding', value: 2081.11, color: '#E2E8F0' },
];

export const paymentMethodsData: DonutDataPoint[] = [
  { name: 'Credit Card', value: 2609.61, color: '#6366F1' },
  { name: 'Check', value: 1271.25, color: '#818CF8' },
  { name: 'Money Wire', value: 1677.03, color: '#C7D2FE' },
];

export const statusDonutData: DonutDataPoint[] = [
  { name: 'Paid', value: 9, color: '#10B981' },
  { name: 'Partial', value: 2, color: '#F59E0B' },
  { name: 'Unpaid', value: 3, color: '#3B82F6' },
  { name: 'Overdue', value: 1, color: '#EF4444' },
];

export const typeDonutData: DonutDataPoint[] = [
  { name: 'Products', value: 6, color: '#6366F1' },
  { name: 'Services', value: 9, color: '#10B981' },
  { name: 'Other', value: 0, color: '#E2E8F0' },
];

export const revenueChartData = [
  { month: 'Jan', revenue: 12400, expenses: 8200 },
  { month: 'Feb', revenue: 18600, expenses: 9100 },
  { month: 'Mar', revenue: 15200, expenses: 7800 },
  { month: 'Apr', revenue: 22800, expenses: 11400 },
  { month: 'May', revenue: 19500, expenses: 10200 },
  { month: 'Jun', revenue: 27300, expenses: 12800 },
  { month: 'Jul', revenue: 31200, expenses: 14600 },
  { month: 'Aug', revenue: 28900, expenses: 13200 },
  { month: 'Sep', revenue: 35400, expenses: 15800 },
  { month: 'Oct', revenue: 33100, expenses: 14400 },
  { month: 'Nov', revenue: 38700, expenses: 16900 },
  { month: 'Dec', revenue: 42500, expenses: 18200 },
];
