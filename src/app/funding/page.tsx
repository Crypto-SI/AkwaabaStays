
import FundingPage from '@/components/akwaaba/funding-page-shell';
import { WalletProvider } from '@/components/akwaaba/wallet-provider';

export default function Funding() {
  return (
    <WalletProvider>
      <FundingPage />
    </WalletProvider>
  );
}
