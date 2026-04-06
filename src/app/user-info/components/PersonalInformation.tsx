import Button from '@/app/components/Button';
import React, { useMemo, useState, useEffect } from 'react';
import Image from 'next/image';
import Input from '@/app/components/Input';
import { useTranslations } from 'next-intl';
import ChangePassword from './account/ChangePassword';
import WithdrawAccount from './account/WithdrawAccount';
import { useUserStore } from '@/app/zustand/userStore';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import PersonalInfoIcon from './icons/PersonalInfoIcon';
import LockIcon from './icons/LockIcon';
import WithdrawIcon from './icons/WithdrawIcon';

type TabType = 'personal' | 'password' | 'withdraw';

interface TabProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

function TabNavigation({ activeTab, setActiveTab }: TabProps) {
  const t = useTranslations('userInfo.personalInfo');
  const tabs = [
    {
      key: 'personal',
      label: t('title'),
      icon: (isActive: boolean) => <PersonalInfoIcon active={isActive} size={16} />,
    },
    {
      key: 'password',
      label: t('changePassword'),
      icon: (isActive: boolean) => <LockIcon active={isActive} size={16} />,
    },
    {
      key: 'withdraw',
      label: t('withdrawAccount'),
      icon: (isActive: boolean) => <WithdrawIcon active={isActive} size={16} />,
    },
  ];

  return (
    <div className="flex gap-2 mb-4 w-full bg-[#fff] p-1 rounded-lg">
      {tabs.map((tab) => (
        <Button
          key={tab.key}
          onClick={() => setActiveTab(tab.key as TabType)}
          variant={'transparent'}
          style={
            activeTab === tab.key
              ? {
                  background:
                    'linear-gradient(180deg, #88D3FC, #fff), linear-gradient(270deg, #88D3FC 0%, rgba(136, 211, 252, 0) 55%)',
                }
              : undefined
          }
          className={`flex !w-1/3 items-center px-3 py-2 rounded-[6px] transition-colors !justify-center hover:bg-[#B8E4F4] hover:text-[#0D0D0D] ${
            activeTab === tab.key ? '!text-[#0095E6] !border !border-solid !border-[#0095E6]' : ''
          }`}>
          {tab.icon(activeTab === tab.key)}
          <span className={`font-medium text-[#5E5E5E] ml-2 ${activeTab === tab.key ? 'text-[#0095E6]' : ''}`}>{tab.label}</span>
        </Button>
      ))}
    </div>
  );
}

export default function PersonalInformation() {
  const { userInfo } = useUserStore();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const urlTab = searchParams.get('subtab') as TabType | null;
  const initialTab =
    urlTab && ['personal', 'password', 'withdraw'].includes(urlTab)
      ? urlTab
      : 'personal';

  const [activeTab, setActiveTab] = useState<TabType>(initialTab);
  const t = useTranslations('userInfo.personalInfo');

  const setActiveTabAndUpdateUrl = (tab: TabType) => {
    setActiveTab(tab);

    const params = new URLSearchParams(searchParams.toString());
    params.set('subtab', tab);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  useEffect(() => {
    setActiveTabAndUpdateUrl('personal');
  }, []);

  useEffect(() => {
    if (
      urlTab &&
      ['personal', 'password', 'withdraw'].includes(urlTab) &&
      urlTab !== activeTab
    ) {
      setActiveTab(urlTab);
    }
  }, [urlTab]);

  const personalFields = useMemo(
    () => [
      {
        label: 'userName',
        value: userInfo?.username,
        icon: '/asset/icons/user_circle.svg',
      },
      {
        label: 'displayName',
        value: userInfo?.screenName,
        icon: '/asset/icons/user_circle.svg',
      },
      {
        label: 'email',
        value: userInfo?.email,
        icon: '/asset/icons/mail.svg',
      },
      {
        label: 'phoneNumber',
        value: userInfo?.phone,
        icon: '/asset/icons/phone.svg',
      },
    ],
    [userInfo]
  );

  const [passwordFormData, setPasswordFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handlePasswordInputChange = (field: string, value: string) => {
    setPasswordFormData((prev) => ({ ...prev, [field]: value }));
  };

  const clearFormPassword = () => {
    setPasswordFormData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Password change submitted:', passwordFormData);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'personal':
        return (
          <div className="space-y-2 w-full bg-[#fff] p-4 rounded-[8px]">
            {personalFields.map((field) => (
              <div
                key={field.label}
                className="flex items-center w-full gap-2">
                <div className="flex items-center gap-2 text-[#5E5E5E] min-w-[140px]">
                <Image
                      src={field.icon}
                      alt={field.label}
                      width={16}
                      height={16}
                      className="text-yellow-100"
                    />
                  <span className="text-sm font-normal">{t(field.label)}</span>
                </div>
                <Input
                  label={undefined}
                  placeholder={field.label}
                  value={field.value}
                  disabled={true}
                  className="text-white border border-[#EBEBEB]"
                  showIconClose={false}
                />
              </div>
            ))}
          </div>
        );
      case 'password':
        return (
          <ChangePassword
            formData={passwordFormData}
            onInputChange={handlePasswordInputChange}
            onSubmit={handlePasswordSubmit}
            clearFormPassword={clearFormPassword}
          />
        );
      case 'withdraw':
        return <WithdrawAccount />;
      default:
        return null;
    }
  };

  return (
    <div>
      <TabNavigation
        activeTab={activeTab}
        setActiveTab={setActiveTabAndUpdateUrl}
      />

      {renderContent()}
    </div>
  );
}
