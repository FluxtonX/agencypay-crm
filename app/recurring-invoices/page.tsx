import TopBar from '@/components/layout/TopBar';
import ComingSoon from '@/components/ui/ComingSoon';

export default function RecurringInvoicesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F1F5F9]">
      <TopBar title="Recurring Invoices" />
      <ComingSoon title="Recurring Invoices Module" />
    </div>
  );
}
