'use client';

import React, { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import HeaderTitleMobile from '@/app/components/HeaderTitleMobile';
import { FaChevronRight } from 'react-icons/fa6';
import Image from 'next/image';
import { useAboutTabStore } from '../zustand/aboutTabStore';
import { useLoadingModalStore } from '../zustand/loadingModalStore';
export default function InformationCenterPage() {
  const t = useTranslations('InformationCenter');
  const router = useRouter();
  const { setting } = useLoadingModalStore();
  const contact = setting?.contactSetting;
  const FORCE_SHOW_ALL_CHANNELS = true; // Temporary UI testing mode

  const supportChannels = useMemo(() => {
    const defaultChannels = {
      telegram: {
        url: 'https://t.me/KORA161',
        userName: '@KORA161',
      },
      email: {
        emailAddress: 'support@kora161.com',
      },
      facebook: {
        url: 'https://facebook.com',
      },
      youtube: {
        url: 'https://youtube.com',
      },
      tiktok: {
        url: 'https://tiktok.com',
        username: '@kora161',
      },
      whatsApp: {
        url: 'https://wa.me/0000000000',
        userName: '+00 000 0000',
      },
    };

    const mergedContact = {
      telegram: {
        url: contact?.telegram?.url || defaultChannels.telegram.url,
        userName:
          contact?.telegram?.userName || defaultChannels.telegram.userName,
      },
      email: {
        emailAddress:
          contact?.email?.emailAddress || defaultChannels.email.emailAddress,
      },
      facebook: {
        url: contact?.facebook?.url || defaultChannels.facebook.url,
      },
      youtube: {
        url: contact?.youtube?.url || defaultChannels.youtube.url,
      },
      tiktok: {
        url: contact?.tiktok?.url || defaultChannels.tiktok.url,
        username: contact?.tiktok?.username || defaultChannels.tiktok.username,
      },
      whatsApp: {
        url: contact?.whatsApp?.url || defaultChannels.whatsApp.url,
        userName:
          contact?.whatsApp?.userName || defaultChannels.whatsApp.userName,
      },
    };

    const channels: {
      key: string;
      title: string;
      subtitle?: string;
      icon: string;
      url?: string;
      copyText?: string;
      layout: 'stacked' | 'inline';
    }[] = [];

    if (contact?.liveChat?.url || contact?.liveChat?.userName) {
      channels.push({
        key: 'liveChat',
        title: 'Live Chat',
        subtitle: contact.liveChat.userName || 'Chat with us',
        icon: '/asset/icons/ic-livechat.svg',
        url: contact.liveChat.url,
        layout: 'stacked',
      });
    }
    if (
      FORCE_SHOW_ALL_CHANNELS ||
      mergedContact.telegram.url ||
      mergedContact.telegram.userName
    ) {
      channels.push({
        key: 'telegram',
        title: 'Telegram',
        subtitle: mergedContact.telegram.userName || mergedContact.telegram.url,
        icon: '/asset/icons/ic-telegram.svg',
        url: mergedContact.telegram.url,
        layout: 'stacked',
      });
    }
    if (FORCE_SHOW_ALL_CHANNELS || mergedContact.email.emailAddress) {
      channels.push({
        key: 'gmail',
        title: 'Email',
        subtitle: mergedContact.email.emailAddress,
        icon: '/asset/icons/icon-email.svg',
        copyText: mergedContact.email.emailAddress,
        layout: 'stacked',
      });
    }
    if (FORCE_SHOW_ALL_CHANNELS || mergedContact.facebook.url) {
      channels.push({
        key: 'facebook',
        title: 'Facebook',
        icon: '/asset/icons/ic-facebook.svg',
        url: mergedContact.facebook.url,
        layout: 'inline',
      });
    }
    if (FORCE_SHOW_ALL_CHANNELS || mergedContact.youtube.url) {
      channels.push({
        key: 'youtube',
        title: 'Youtube',
        icon: '/asset/icons/ic-youtube.svg',
        url: mergedContact.youtube.url,
        layout: 'inline',
      });
    }
    if (
      FORCE_SHOW_ALL_CHANNELS ||
      mergedContact.tiktok.url ||
      mergedContact.tiktok.username
    ) {
      channels.push({
        key: 'tiktok',
        title: 'Tiktok',
        icon: '/asset/icons/ic-tiktok.svg',
        url: mergedContact.tiktok.url,
        layout: 'inline',
      });
    }
    if (
      FORCE_SHOW_ALL_CHANNELS ||
      mergedContact.whatsApp.url ||
      mergedContact.whatsApp.userName
    ) {
      channels.push({
        key: 'whatsapp',
        title: 'WhatsApp',
        subtitle:
          mergedContact.whatsApp.userName || mergedContact.whatsApp.url,
        icon: '/asset/icons/ic-whatsapp.svg',
        url: mergedContact.whatsApp.url,
        layout: 'stacked',
      });
    }

    return channels;
  }, [contact, FORCE_SHOW_ALL_CHANNELS]);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const menuItems = [
    {
      key: 'aboutUs',
      title: t('menu.aboutUs'),
      icon: (
        <Image
          src="/asset/icons/about_us.svg"
          alt="check_verified"
          width={20}
          height={20}
        />
      ),
      route: '/about-us/about',
    },
    {
      key: 'privacyPolicy',
      title: t('menu.privacyPolicy'),
      icon: (
        <Image
          src="/asset/icons/primacy_policy.svg"
          alt="shield_tick"
          width={20}
          height={20}
        />
      ),
      route: '/about-us/privacyPolicy',
    },
    {
      key: 'termsCondition',
      title: t('menu.termsCondition'),
      icon: (
        <Image
          src="/asset/icons/term_condition.svg"
          alt="file_check"
          width={20}
          height={20}
        />
      ),
      route: '/about-us/termsCondition',
    },
    {
      key: 'registrationInstructions',
      title: t('menu.registrationInstructions'),
      icon: (
        <Image
          src="/asset/icons/registration_instruction.svg"
          alt="user_check"
          width={20}
          height={20}
        />
      ),
      route: '/faq',
    },
    {
      key: 'InformationCenter',
      title: t('menu.InformationCenter'),
      icon: (
        <Image
          src="/asset/icons/infor.svg"
          alt="user_check"
          width={20}
          height={20}
        />
      ),
      route: '/information-center',
    },
  ];
  const { selected, setSelected: setActiveTab } = useAboutTabStore();

  const handleMenuClick = (item: any) => {
    if (item.key === 'aboutUs') {
      setActiveTab('about');
    } else if (item.key === 'privacyPolicy') {
      setActiveTab('privacyPolicy');
    } else if (item.key === 'termsCondition') {
      setActiveTab('termsCondition');
    }
    router.push(item.route);
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2] text-black">
      <HeaderTitleMobile title={t('title')} />

      <div className="px-3 p-2 bg-[#fff] mt-4 mx-4 rounded-lg">
        {menuItems.map((item, index) => (
          <div
            key={item.key}
            onClick={() => handleMenuClick(item)}
            className="relative flex items-center justify-between px-3 py-4 bg-[#fff] rounded-lg cursor-pointer transition-colors overflow-hidden">
            <div className="flex items-center gap-3">
              {item.icon}
              <span className="text-black text-sm font-medium">
                {item.title}
              </span>
            </div>
            <FaChevronRight className="w-4 h-4 text-[#5E5E5E]" />
            {index !== menuItems.length - 1 && (
              <div
                className="absolute bottom-0 left-2.5 right-2.5 h-[1px] pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(140,140,140,0) 0%, rgba(140,140,140,0.3) 50%, rgba(140,140,140,0) 100%)',
                }}
              />
            )}
          </div>
        ))}
      </div>
      {supportChannels.length > 0 && (
        <>
          <div className="text-[#0D0D0D] text-sm font-medium text-left ml-4 w-full my-3">
            {t('quickConnect')}
          </div>
          <div className="grid grid-cols-3 gap-3 px-4 pb-6">
            {supportChannels.map((channel) => {
              if (channel.layout === 'stacked') {
                const Wrapper = channel.copyText ? 'div' : 'a';
                const wrapperProps = channel.copyText
                  ? { onClick: () => handleCopy(channel.copyText!, channel.key) }
                  : { href: channel.url, target: '_blank', rel: 'noopener noreferrer' };
                return (
                  <Wrapper
                    key={channel.key}
                    {...(wrapperProps as any)}
                    className="flex flex-col items-start gap-2.5 p-3 bg-[#fff] rounded-lg overflow-hidden cursor-pointer">
                    <div className="w-7 h-7 flex items-center justify-center">
                      <Image
                        src={channel.icon}
                        alt={channel.title}
                        width={24}
                        height={24}
                      />
                    </div>
                    <div className="text-start w-full min-w-0">
                      <p className="text-black text-xs font-bold truncate">
                        {channel.title}
                      </p>
                      {channel.subtitle && (
                        <p className="text-[#0095E6] text-[12px] font-normal truncate">
                          {copiedKey === channel.key ? 'Copied!' : channel.subtitle}
                        </p>
                      )}
                    </div>
                  </Wrapper>
                );
              }

              return (
                <a
                  key={channel.key}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 bg-[#fff] rounded-lg truncate">
                    <span className="flex flex-col items-start gap-2">
                    <Image
                    src={channel.icon}
                    alt={channel.title}
                    width={18}
                    height={18}
                  />
                  <p className="text-black text-xs font-bold truncate">
                    {channel.title}
                  </p>

                    </span>
                  
                </a>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
