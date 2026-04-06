'use client';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Button from '@/app/components/Button';
import { useUserStore } from '@/app/zustand/userStore';

const DepositWithdrawMobile = () => {
  const tHeader = useTranslations('Header');
  const { userInfo } = useUserStore();
  const router = useRouter();

  return (
    <div className="flex md:hidden justify-center items-center gap-4 p-3 w-full">
      <Button
        variant="primary"
        className="!w-full text-center !justify-center"
        onClick={() => {
          if (!userInfo) {
            router.push('/login');
            return;
          }
          router.push('/deposit');
        }}>
        {tHeader('deposit')}
      </Button>
      <Button
        variant="outline"
        className="!w-full text-center"
        onClick={() => {
          if (!userInfo) {
            router.push('/login');
            return;
          }
          const backUrl = window.location.pathname + window.location.search;
          const encodedBackUrl = encodeURIComponent(backUrl);
          router.push(`/withdraw?back=${encodedBackUrl}`);
        }}>
        {tHeader('withdraw')}
      </Button>
    </div>
  );
};

export default DepositWithdrawMobile;
