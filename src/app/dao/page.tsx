import DaoPage from '@/components/akwaaba/dao-shell';
import { WalletProvider } from '@/components/akwaaba/wallet-provider';

export default function DAO() {
  return (
    <WalletProvider>
      <DaoPage />
    </WalletProvider>
  );
}
