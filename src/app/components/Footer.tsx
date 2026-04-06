import { useMemo } from 'react';
import Image from 'next/image';
import ProviderBar from '@/app/home/components/ProviderBar';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useLoadingModalStore } from '../zustand/loadingModalStore';
import { menus } from '@/app/utils/menu';

const footerProviders = (() => {
  const seen = new Set<string>();
  const result: { key: string; logo: string; label?: string }[] = [];
  for (const menu of menus) {
    if (!menu.subMenu) continue;
    for (const sub of menu.subMenu) {
      const s = sub as any;
      const logo = s.logo || s.icon;
      if (!logo || seen.has(s.key)) continue;
      seen.add(s.key);
      result.push({ key: s.key, logo, label: s.label || s.key });
    }
  }
  return result;
})();

const providers = [
  { id: 1, image: 'https://cdn-du.testingsystem.xyz/asset/banks/seabank.png' },
  { id: 2, image: 'https://cdn-du.testingsystem.xyz/asset/banks/jago.png' },
  { id: 3, image: 'https://cdn-du.testingsystem.xyz/asset/banks/ovo.png' },
  { id: 4, image: 'https://cdn-du.testingsystem.xyz/asset/banks/dana.png' },
  { id: 5, image: 'https://cdn-du.testingsystem.xyz/asset/banks/gopay.png' },
  { id: 6, image: 'https://cdn-du.testingsystem.xyz/asset/banks/bca.png' },
  { id: 7, image: 'https://cdn-du.testingsystem.xyz/asset/banks/mandiri.png' },
  { id: 8, image: 'https://cdn-du.testingsystem.xyz/asset/banks/shopee.png' },
  { id: 9, image: 'https://cdn-du.testingsystem.xyz/asset/banks/bri.png' },
  { id: 10, image: 'https://cdn-du.testingsystem.xyz/asset/banks/bni.png' },
];

export default function Footer({ isSlow = false }: { isSlow?: boolean }) {
  const t = useTranslations('Footer');
  const router = useRouter();
  const { setting } = useLoadingModalStore();

  const handleAboutNavigation = (tab: string) => {
    router.push(`/about-us/${tab}`);
  };

  const hasContactData = useMemo(() => {
    const contact = setting?.contactSetting;
    return (
      !!contact?.telegram?.url ||
      !!contact?.telegram?.userName ||
      !!contact?.whatsApp?.url ||
      !!contact?.whatsApp?.userName ||
      !!contact?.email?.emailAddress ||
      !!contact?.liveChat?.url ||
      !!contact?.liveChat?.userName ||
      !!contact?.facebook?.url ||
      !!contact?.youtube?.url ||
      !!contact?.tiktok?.url ||
      !!contact?.tiktok?.username
    );
  }, [setting?.contactSetting]);

  return (
    <>
      <ProviderBar providers={providers} isSlow={isSlow} />

      <footer className="bg-white py-14">
        <div className="w-2/3 mx-auto">
          <div className="grid grid-cols-6 gap-3 mb-12">
            {footerProviders.map((provider) => (
              <div
                key={provider.key}
                className="flex items-center justify-center rounded-lg bg-[#E3E3E3] p-2">
                <Image
                  src={provider.logo}
                  alt={provider.label || provider.key}
                  height={37}
                  width={90}
                  className="w-[90px] h-[37px] object-contain grayscale opacity-60"
                />
              </div>
            ))}
          </div>

          <div
            className={
              hasContactData
                ? 'grid grid-cols-11 gap-3'
                : 'grid grid-cols-8 gap-3'
            }>
            <div
              className={
                hasContactData ? 'col-span-4 max-w-5/6' : 'col-span-4 max-w-5/6'
              }>
              <Image
                src={'/asset/images/logo_kaya.png'}
                alt="logo"
                width={67.44}
                height={48.69}
                className={
                  'object-contain scale-[1.5]! md:scale-[1.8]! bg-contain mb-4 ml-6'
                }
                priority
              />
              <p className="text-black text-sm mr-6">{t('description')}</p>
              <div className="flex items-center gap-2 mt-4">
                <Image
                  src="https://cdn-du.testingsystem.xyz/asset/category/18plus.png"
                  alt="18plus"
                  width={40}
                  height={40}
                />
                <Image
                  src="https://cdn-du.testingsystem.xyz/asset/category/country.png"
                  alt="country"
                  width={40}
                  height={40}
                />
                <Image
                  src="https://cdn-du.testingsystem.xyz/asset/category/country.png"
                  alt="country"
                  width={40}
                  height={40}
                />
              </div>
            </div>
            <div className="col-span-2">
              <h3 className="text-black font-bold text-sm mb-4 ">
                {t('sections.brand')}
              </h3>
              <ul className="space-y-2 text-sm text-black">
                <li>
                  <p
                    onClick={() => {
                      handleAboutNavigation('about');
                    }}
                    className="hover:text-[#0095E6] cursor-pointer">
                    {t('brand.aboutUs')}
                  </p>
                </li>

                <li>
                  <p
                    onClick={() => {
                      handleAboutNavigation('privacyPolicy');
                    }}
                    className="hover:text-[#0095E6] cursor-pointer">
                    {t('brand.privacyPolicy')}
                  </p>
                </li>
                <li>
                  <p
                    onClick={() => {
                      handleAboutNavigation('termsCondition');
                    }}
                    className="hover:text-[#0095E6] cursor-pointer">
                    {t('brand.terms')}
                  </p>
                </li>
              </ul>
            </div>
            <div className="col-span-2">
              <h3 className="text-black font-bold text-sm mb-4">
                {t('sections.information')}
              </h3>
              <ul className="space-y-2 text-sm text-black">
                <li>
                  <p
                    onClick={() => {
                      router.push('/promotion');
                    }}
                    className="hover:text-[#0095E6] cursor-pointer">
                    {t('information.promotion')}
                  </p>
                </li>
                <li className="opacity-50 pointer-events-none">
                  <p className="cursor-not-allowed">{t('information.news')}</p>
                </li>
                {/* <p onClick={() => { router.push("/news") }} className="hover:text-gold-100 cursor-pointer">{t("information.news")}</p> */}
                <li>
                  <p
                    onClick={() => {
                      router.push('/faq');
                    }}
                    className="hover:text-[#0095E6] cursor-pointer">
                    {t('information.faq')}
                  </p>
                </li>
              </ul>
            </div>
            {hasContactData && (
              <div className="col-span-3">
                <h3 className="text-black font-bold text-sm mb-4">
                  {t('sections.supportLinks')}
                </h3>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] max-w-[300px] gap-2 text-black text-xs">
                  {(setting?.contactSetting?.telegram?.url ||
                    setting?.contactSetting?.telegram?.userName) && (
                    <a
                      href={setting.contactSetting.telegram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex gap-1.5 w-full px-2 py-2 bg-[#E3E3E3] rounded items-center hover:bg-black-800 transition-colors">
                      <Image
                        src="/asset/icons/ic-telegram.svg"
                        alt="Telegram"
                        width={16}
                        height={16}
                        className="flex-shrink-0"
                      />
                      <span className="truncate">
                        {setting.contactSetting.telegram.userName ||
                          setting.contactSetting.telegram.url}
                      </span>
                    </a>
                  )}
                  {setting?.contactSetting?.whatsApp?.url && (
                    <a
                      href={setting.contactSetting.whatsApp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex gap-1.5 w-full px-2 py-2 bg-[#E3E3E3] rounded items-center hover:bg-black-800 transition-colors">
                      <Image
                        src="/asset/icons/ic-whatsapp.svg"
                        alt="WhatsApp"
                        width={16}
                        height={16}
                        className="flex-shrink-0"
                      />
                      <span className="truncate">
                        {setting.contactSetting.whatsApp.userName ||
                          setting.contactSetting.whatsApp.url}
                      </span>
                    </a>
                  )}
                  {setting?.contactSetting?.email?.emailAddress && (
                    <a
                      href={`mailto:${setting.contactSetting.email.emailAddress}`}
                      className="flex gap-1.5 w-full px-2 py-2 bg-[#E3E3E3] rounded items-center hover:bg-black-800 transition-colors">
                      <Image
                        src="/asset/icons/icon-email.svg"
                        alt="Email"
                        width={16}
                        height={16}
                        className="flex-shrink-0"
                      />
                      <span className="truncate">
                        {setting.contactSetting.email.emailAddress}
                      </span>
                    </a>
                  )}
                  {setting?.contactSetting?.liveChat?.url && (
                    <a
                      href={setting.contactSetting.liveChat.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex gap-1.5 w-full px-2 py-2 bg-[#E3E3E3] rounded items-center hover:bg-black-800 transition-colors">
                      <Image
                        src="/asset/icons/ic-livechat.svg"
                        alt="Live Chat"
                        width={16}
                        height={16}
                        className="flex-shrink-0"
                      />
                      <span className="truncate">
                        {setting.contactSetting.liveChat.userName ||
                          setting.contactSetting.liveChat.url}
                      </span>
                    </a>
                  )}
                  {setting?.contactSetting?.facebook?.url && (
                    <a
                      href={setting.contactSetting.facebook.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex gap-1.5 w-full px-2 py-2 bg-[#E3E3E3] rounded items-center hover:bg-black-800 transition-colors">
                      <Image
                        src="/asset/icons/ic-facebook.svg"
                        alt="Facebook"
                        width={16}
                        height={16}
                        className="flex-shrink-0"
                      />
                      <span className="truncate">
                        {setting.contactSetting.facebook.url}
                      </span>
                    </a>
                  )}
                  {setting?.contactSetting?.youtube?.url && (
                    <a
                      href={setting.contactSetting.youtube.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex gap-1.5 w-full px-2 py-2 bg-black-850 rounded items-center hover:bg-black-800 transition-colors">
                      <Image
                        src="/asset/icons/ic-youtube.svg"
                        alt="Youtube"
                        width={16}
                        height={16}
                        className="flex-shrink-0"
                      />
                      <span className="truncate">
                        {setting.contactSetting.youtube.url}
                      </span>
                    </a>
                  )}
                  {setting?.contactSetting?.tiktok?.url && (
                    <a
                      href={setting.contactSetting.tiktok.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex gap-1.5 w-full px-2 py-2 bg-black-850 rounded items-center hover:bg-black-800 transition-colors">
                      <Image
                        src="/asset/icons/ic-tiktok.svg"
                        alt="TikTok"
                        width={16}
                        height={16}
                        className="flex-shrink-0"
                      />
                      <span className="truncate">
                        {setting.contactSetting.tiktok.username ||
                          setting.contactSetting.tiktok.url}
                      </span>
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </footer>
      <div className="py-3 text-center bg-[#fff] border-t border-[#E3E3E3]">
        <p className="text-black text-xs">{t('copyright')}</p>
      </div>
    </>
  );
}
