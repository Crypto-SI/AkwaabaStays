import { WalletProvider } from '@/components/akwaaba/wallet-provider';
import DashboardShell from '@/components/akwaaba/dashboard-shell';

export default function DashboardPage() {
  return (
    <WalletProvider>
      <DashboardShell />
    </WalletProvider>
  );
}