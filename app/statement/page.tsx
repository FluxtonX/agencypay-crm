import TopBar from '@/components/layout/TopBar';
import ComingSoon from '@/components/ui/ComingSoon';

export default function StatementPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F1F5F9]">
      <TopBar title="Statement" />
      <ComingSoon title="Statement Module" />
    </div>
  );
}
