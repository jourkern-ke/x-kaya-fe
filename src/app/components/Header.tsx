'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Button from './Button';
import { useUserStore } from '../zustand/userStore';
import { useAuth } from '../providers/AuthProvider';
import { FaUserCircle } from 'react-icons/fa';
import { FaChevronRight } from 'react-icons/fa6';
import { useTranslations } from 'next-intl';
import TextGradient from './TextGradient';
import { useRouter, usePathname } from 'next/navigation';
import { useFishingProviderStore } from '../zustand/fishingProviderStore';
import { menus } from '../utils/menu';
import { cn } from '../utils/utils';
import { useSlotsProviderStore } from '../zustand/slotsProviderStore';
import Input from './Input';
import { toastCustom } from './toast/custom';
import { useIsMobile } from './login/useIsMobile';
import { formatNumber } from '../utils/format';
import useLaunchGame from '../live-casino/logic/useLaunchGame';
import { useTabFocusRefresh } from '../hooks/useTabFocusRefresh';
import useLaunchGameSport from '../sport/logic/useLaunchGameSport';
import useLaunchGameLottery from '@/app/hooks/useLaunchGame';
import { useLoadingModalStore } from '../zustand/loadingModalStore';
import CountryLanguageDropdown from './CountryLanguageDropdown';

const getHoverImageUrl = (url?: string) => {
  if (!url) return '';
  const lastDotIndex = url.lastIndexOf('.');
  if (lastDotIndex === -1) return url;
  return (
    url.substring(0, lastDotIndex) + '_hover' + url.substring(lastDotIndex)
  );
};

const Header: React.FC = () => {
  const { userInfo } = useUserStore();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations('Header');
  const tModal = useTranslations('loginModal');
  const tSetting = useTranslations('setting');

  const [loading, setLoading] = useState(false);
  const { login, isLogined } = useAuth();
  const isMobile = useIsMobile();
  const { setIsFromMenuParent, setProvider: setProviderFishing } =
    useFishingProviderStore();
  const {
    setIsFromMenuParent: setIsFromMenuParentSlots,
    setProvider: setProviderSlot,
  } = useSlotsProviderStore();
  const { launchGame: launchGameLottery } = useLaunchGameLottery();
  const { setting } = useLoadingModalStore();

  useTabFocusRefresh();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const onSubmit = async () => {
    setLoading(true);
    try {
      await login({ username, password });
    } catch (err: any) {
      const errorMessage =
        err?.response?.data?.message ||
        err?.message ||
        t('errors.loginFailedModal');
      toastCustom.error(errorMessage);
    } finally {
      setLoading(false);
      setUsername('');
      setPassword('');
    }
  };

  const clearForm = () => {
    setUsername('');
    setPassword('');
  };

  useEffect(() => {
    clearForm();
  }, [isLogined]);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[#fff]">
      <div
        className={cn(
          ' h-[64px] bg-[#fff] flex items-center z-50 relative justify-between md:w-2/3 mx-auto w-full md:px-0 px-4',
        )}>
        <div className="flex items-center gap-20">
          <button
            className={cn(
              'flex items-center flex-shrink-0 md:w-[120px] w-[100px] cursor-pointer',
            )}
            onClick={() => router.push('/home')}>
            <Image
              // src={setting?.pageSetting?.logoUrl || '/asset/images/logo_kaya.png'
              src={'/asset/images/logo_kaya.png'}
              alt="logo"
              width={100}
              height={100}
              className={cn(
                'object-cover w-full h-full bg-contain',
              )}
              priority
            />
          </button>
          <div className="hidden md:flex items-center gap-12">
            <button
              type="button"
              onClick={() => router.push('/rtp-slot')}
              className="group cursor-pointer transition-opacity hover:opacity-90 md:w-[45px]"
              aria-label="RTP Slot">
              <Image
                src="/asset/icons/RTP%20slot.png"
                alt="RTP Slot"
                width={67.44}
                height={48.69}
                className="object-contain scale-[1.8]! bg-contain transition-[filter] duration-200 group-hover:drop-shadow-[0_0_12px_rgba(253,220,19,0.9)]"
                priority
              />
            </button>
            <button
              type="button"
              className="group cursor-pointer md:w-[45px]"
              aria-label="Lucky Wheel"
              onClick={() => router.push('/lucky-wheel')}>
              <Image
                src="/asset/icons/Lucky%20Wheel.png"
                alt="Lucky Wheel"
                width={67.44}
                height={48.69}
                className="object-contain scale-[1.8]! bg-contain transition-[filter] duration-200 group-hover:drop-shadow-[0_0_12px_rgba(253,220,19,0.9)]"
                priority
              />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {!userInfo && (
            <form className="md:flex hidden gap-2.5 " autoComplete="off">
              <Input
                label={undefined}
                variant="border"
                placeholder={tModal('username')}
                value={username}
                onChange={(e) => setUsername(e.target.value.toLowerCase())}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    if (document.activeElement) {
                      (document.activeElement as HTMLElement).blur();
                    }
                    if (
                      username.trim().length === 0 ||
                      password.trim().length === 0
                    ) {
                      router.push('/login');
                    } else {
                      onSubmit();
                    }
                  }
                }}
                className="w-[180px] h-[38px]"
                icon={
                  <Image
                    src="/asset/icons/user_circle.svg"
                    alt="user_circle"
                    width={16}
                    height={16}
                  />
                }
                autoComplete="new-password"
                id="header-username"
                name="header-username"
              />
              <Input
                label={undefined}
                placeholder={tModal('password')}
                variant="border"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    if (document.activeElement) {
                      (document.activeElement as HTMLElement).blur();
                    }
                    if (
                      username.trim().length === 0 ||
                      password.trim().length === 0
                    ) {
                      router.push('/login');
                    } else {
                      onSubmit();
                    }
                  }
                }}
                className="w-[180px] h-[38px]"
                showIconShowPassword={false}
                icon={
                  <Image
                    src="/asset/icons/lock.svg"
                    alt="user_circle"
                    width={16}
                    height={16}
                    className="text-yellow-100"
                  />
                }
                autoComplete="new-password"
                id="header-password"
                name="header-password"
              />
            </form>
          )}
          {userInfo && (
            <Button
              className="flex items-center rounded-full cursor-pointer gap-1.5 bg-[#fff] text-black border-[#00A6FF] border-[1px] px-1.5 focus:!ring-1 focus:!ring-[#00A6FF] focus:!outline-none"
              onClick={() => {
                router.push(isMobile ? '/account' : '/user-info?tab=account');
              }}>
              {userInfo.avatar && userInfo.avatar !== '' ? (
                <div className="flex-shrink-0 w-6 h-6 rounded-full flex">
                  <Image
                    src={userInfo.avatar}
                    alt="avatar"
                    width={24}
                    height={24}
                    className="rounded-full object-cover "
                  />
                </div>
              ) : (
                <FaUserCircle className="w-6 h-6 text-yellow-200" />
              )}
              <span className="flex flex-col md:flex-row items-center">
                <span className="text-[#0D0D0D] text-[10px] md:text-[14px] items-center md:font-normal pl-2">{userInfo.screenName}</span>
                <span className="w-[1px] h-4 bg-[#EBEBEB] mx-2 hidden md:flex" />
                <TextGradient variant="solid-blue" className="font-bold text-[14px]">
                  {formatNumber(
                    Number(userInfo?.userBalance?.balance || 0).toFixed(0),
                  )}
                </TextGradient>
              </span>
              <FaChevronRight className="text-[#00A6FF] w-3 h-3 ml-1 flex-shrink-0" />
            </Button>
          )}
          {!userInfo && (
            <Button
              variant="outline-blue"
              className=" px-6"
              onClick={() => {
                if (
                  username.trim().length === 0 ||
                  password.trim().length === 0
                ) {
                  router.push('/login');
                } else {
                  onSubmit();
                }
              }}>
              {t('login')}
            </Button>
          )}
          {!userInfo && (
            <Button
              variant="solid-blue"
              className=" px-6"
              onClick={() => {
                router.push('/register');
              }}>
              {t('register')}
            </Button>
          )}
          {userInfo && (
            <div className="md:flex hidden items-center gap-3">
              <Button
                variant="solid-gold"
                className=" px-6"
                onClick={() => {
                  router.push('/user-info?tab=deposit&method=bank');
                }}>
                {t('deposit')}
              </Button>
              <Button
                variant="solid-blue"
                className="px-6"
                onClick={() => {
                  const backUrl =
                    window.location.pathname + window.location.search;
                  const encodedBackUrl = encodeURIComponent(backUrl);

                  router.push(`/user-info?tab=withdraw&back=${encodedBackUrl}`);
                }}>
                {t('withdraw')}
              </Button>
            </div>
          )}
          <CountryLanguageDropdown />
        </div>
      </div>
      <div className="relative w-full bg-gradient-to-r from-[#B8E4F400] via-[#B8E4F4] to-[#B8E4F400] md:flex hidden flex-col items-center justify-center">
        <div className="flex flex-row items-center justify-between gap-0 w-fit mx-auto">
          {menus.map((menu: any) => {
            const active =
              (menu.key === 'sport' && pathname === '/sport') ||
              (menu.key === 'fishing' && pathname === '/fishing') ||
              (menu.key === 'slots' && pathname === '/slots') ||
              (menu.key === 'cock-fight' && pathname === '/cock-fight') ||
              (menu.key === 'quick-game' && pathname === '/quick-game') ||
              (menu.key === 'live-casino' && pathname === '/live-casino') ||
              (menu.key === 'promotion' && pathname === '/promotion') ||
              (menu.key === 'lottery' && pathname === '/lottery');

            const isMaintenance = setting?.menu?.find(
              (f) => f?.key === menu.key,
            )?.isMaintenance;

            return (
              <div className={'group'} key={menu.key}>
                <button
                  className={cn(
                    `flex cursor-pointer relative items-center 2xl:px-7 3xl:px-9 xl:px-6 px-3 gap-[6px] py-1 h-[40px] text-[14px] font-semibold text-base ${
                      menu.inActive || isMaintenance
                        ? 'cursor-not-allowed'
                        : 'hover-gradient-gold cursor-pointer text-[#4A4A4A]'
                    }  ${active ? 'active-gradient-gold' : ''} `,
                    {
                      'cursor-not-allowed ': isMaintenance,
                    },
                  )}
                  onClick={() => {
                    if (menu.inActive || isMaintenance) {
                      return;
                    }
                    if (menu.key === 'sport') {
                      router.push('/sport');
                    }
                    if (menu.key === 'fishing') {
                      router.push('/fishing');
                      if (menu?.subMenu) {
                        setIsFromMenuParent(true);
                        setProviderFishing(menu?.subMenu?.[0]);
                      }
                    }
                    if (menu.key === 'slots') {
                      router.push('/slots');
                      if (menu?.subMenu) {
                        setIsFromMenuParentSlots(true);
                        setProviderSlot(menu?.subMenu?.[0]);
                      }
                    }
                    if (menu.key === 'lottery') {
                      router.push('/lottery');
                      // launchGameLottery(menu.providerId as string);
                      return;
                    }
                    if (menu.key === 'cock-fight') {
                      launchGameLottery(menu.providerId as string);
                      // router.push('/cock-fight');
                      return;
                    }
                    if (menu.key === 'quick-game') {
                      router.push('/quick-game');
                    }
                    if (menu.key === 'live-casino') {
                      router.push('/live-casino');
                    }
                    if (menu.key === 'promotion') {
                      router.push('/promotion');
                    }
                  }}>
                  {isMaintenance && (
                    <span className="absolute px-1 text-center max-h-[14px] top-0 right-0 font-medium text-[10px] bg-[#6A6351] rounded-tl-[6px] rounded-br-[6px] opacity-100!">
                      {tSetting('maintenance')}
                    </span>
                  )}
                  {menu.key === 'promotion' || menu.inActive ? (
                    <Image
                      src={menu.icon}
                      alt={menu.key}
                      width={20}
                      height={20}
                      className={
                        menu.key === 'promotion'
                          ? 'swing-image'
                          : 'grayscale opacity-20'
                      }
                      priority
                    />
                  ) : (
                    <>
                      <span
                        className={cn(
                          'flex-shrink-0 group-hover:block hidden',
                          active ? 'block' : 'hidden',
                          {
                            'opacity-20': isMaintenance,
                          },
                        )}>
                        <Image
                          src={menu.iconHover}
                          alt={menu.key}
                          width={34}
                          height={34}
                          className="act"
                          priority
                        />
                      </span>
                      <span
                        className={cn(
                          'flex-shrink-0  group-hover:hidden',
                          active ? 'hidden' : 'block',
                          {
                            'opacity-20': isMaintenance,
                          },
                        )}>
                        <Image
                          src={menu.icon}
                          alt={menu.key}
                          width={34}
                          height={34}
                          priority
                        />
                      </span>
                    </>
                  )}

                  <span
                    className={cn({
                      'opacity-20': isMaintenance,
                    })}>
                    {t(menu.key)}
                  </span>
                  <div
                    className={cn(
                      'h-[2px] bg-[#0095E6] w-full top-[40px] left-0 right-0 absolute',
                      active
                        ? 'flex'
                        : menu.inActive
                          ? 'hidden'
                          : 'group-hover:flex hidden',
                    )}
                  />
                </button>

                {/*dropdown*/}
                {menu?.subMenu &&
                  menu.key !== 'quick-game' &&
                  !isMaintenance && (
                    <div className="absolute top-[42px] left-0 right-0 w-[100%] shadow-lg h-fit bg-[#FFFFFF99] backdrop-blur-md transform origin-top scale-y-50 invisible opacity-0 group-hover:scale-y-100 group-hover:visible group-hover:opacity-100 transition-all group-hover:duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] duration-75 overflow-visible">
                      <div className="w-[85%] mx-auto">
                        <div
                          className={cn(
                            ' gap-12',
                            menu.key === 'sport'
                              ? 'flex justify-center gap-6 items-center mb-4'
                              :                             menu.key === 'fishing'
                              ? 'flex flex-wrap justify-center gap-6 items-center'
                              : menu.key === 'slots'
                                ? 'gap-6 w-full grid grid-cols-7 items-center '
                                : 'gap-8 flex justify-center w-full items-center mb-8',
                            {
                              'flex justify-center items-center pt-2.5 gap-8':
                                menu.key === 'lottery',
                            },
                          )}>
                          {menu?.subMenu?.map((item: any) => (
                            <RenderSubMenu
                              key={item.key}
                              itemSubMenu={item}
                              menuKey={menu.key}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
              </div>
            );
          })}
        </div>
        <div
          className="w-full h-[2px]"
          style={{
            background:
              'linear-gradient(270deg, rgba(134, 101, 28, 0.00) 10%, #0095E6 50%, rgba(134, 101, 28, 0.00) 90%)',
          }}
        />
      </div>
    </div>
  );
};

const RenderSubMenu: React.FC<{ itemSubMenu: any; menuKey: string }> = ({
  itemSubMenu,
  menuKey,
}) => {
  const router = useRouter();
  const { launchMenuGame } = useLaunchGame();
  const { launchGameSport } = useLaunchGameSport();
  const { setProvider, setIsFromMenuParent } = useFishingProviderStore();
  const {
    setProvider: setProviderSlots,
    setIsFromMenuParent: setIsFromMenuParentSlots,
  } = useSlotsProviderStore();

  switch (menuKey) {
    case 'slots':
      return (
        <div
          onClick={() => {
            setIsFromMenuParentSlots(true);
            if (!itemSubMenu.providerId) return;
            setProviderSlots(itemSubMenu);
            router.push('/slots');
          }}
          className={cn(
            'relative group/item w-[168px] cursor-pointer',
            !itemSubMenu.providerId &&
              'grayscale cursor-not-allowed opacity-50',
          )}>
            <div className="relative overflow-visible h-[219px]">
            <div className="relative h-full w-full overflow-hidden">
              <Image
                src={itemSubMenu.icon}
                alt={itemSubMenu.key}
                width={573}
                height={580}
                className={cn(
                  'object-cover h-full w-full transition-opacity duration-300',
                  itemSubMenu.iconHover ? 'group-hover/item:opacity-0' : '',
                )}
              />
              {itemSubMenu.iconHover && (
                <Image
                  src={itemSubMenu.iconHover}
                  alt={`${itemSubMenu.key} hover`}
                  width={573}
                  height={580}
                  className="absolute inset-0 object-cover h-full w-full opacity-0 group-hover/item:opacity-100 transition-opacity duration-300"
                />
              )}
            </div>
            <div className="absolute left-0 right-0 bottom-[24px] translate-y-[20px] opacity-0 group-hover/item:translate-y-0 group-hover/item:opacity-100 transition-all duration-300 ease-out pointer-events-none z-20">
              <div
                className="py-2 px-3 text-center"
                style={{
                  background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.95) 20%, rgba(255,255,255,0.95) 80%, rgba(255,255,255,0) 100%)',
                }}>
                <span
                  className="font-bold text-[16px] tracking-wider uppercase"
                  style={{
                    background: 'linear-gradient(90deg, #006094 6.47%, #0095E6 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>
                  {itemSubMenu.label || itemSubMenu.key}
                </span>
              </div>
            </div>
          </div>

        </div>
      );
    case 'fishing':
      return (
        <div
          onClick={() => {
            setIsFromMenuParent(true);
            if (!itemSubMenu.providerId) return;
            setProvider(itemSubMenu);
            router.push('/fishing');
          }}
          className={cn(
            'group/item relative w-[8.9583vw] h-[10.9896vw] flex flex-col justify-end transition-all duration-300 ease-in-out cursor-pointer',
            !itemSubMenu.providerId &&
              'grayscale cursor-not-allowed opacity-50',
          )}>
          <div className="relative w-full h-full">
            <Image
              src={itemSubMenu.icon}
              alt={itemSubMenu.key}
              fill
              className={cn(
                'object-contain transition-opacity duration-300',
                itemSubMenu.icon_hover ? 'group-hover/item:opacity-0' : '',
              )}
            />
            {itemSubMenu.icon_hover && (
              <Image
                src={itemSubMenu.icon_hover}
                alt={`${itemSubMenu.key} hover`}
                fill
                className="object-contain opacity-0 group-hover/item:opacity-100 transition-opacity duration-00"
              />
            )}
          </div>
        </div>
      );
    case 'sport':
      return (
        <div
          onClick={() => {
            if (itemSubMenu.providerId) {
              launchGameSport(itemSubMenu.providerId);
            }
          }}
          className={cn(
            'group/item relative w-[8.9583vw] h-[10.9896vw] flex flex-col justify-end transition-all duration-300 ease-in-out cursor-pointer',
            !itemSubMenu.providerId &&
              'grayscale cursor-not-allowed opacity-50',
          )}>
          <div className="relative w-full h-full">
            <Image
              src={itemSubMenu.button || itemSubMenu.icon}
              alt={itemSubMenu.key}
              fill
              className={cn(
                'object-contain transition-all duration-500 ease-in-out',
                itemSubMenu.buttonHover ? 'group-hover/item:opacity-0 group-hover/item:scale-95' : '',
              )}
            />
            {itemSubMenu.buttonHover && (
              <Image
                src={itemSubMenu.buttonHover}
                alt={`${itemSubMenu.key} hover`}
                fill
                className="object-contain opacity-0 scale-105 group-hover/item:opacity-100 group-hover/item:scale-100 transition-all duration-500 ease-in-out"
              />
            )}
          </div>
        </div>
      );
    case 'live-casino':
      return (
        <div
          onClick={() => {
            if (!itemSubMenu.providerId) return;
            if (itemSubMenu.haveDetail) {
              router.push('/live-casino/' + itemSubMenu.key);
            } else {
              launchMenuGame(itemSubMenu);
            }
          }}
          className={cn(
            'group/item relative w-[8.3333vw] h-[10.9896vw] flex flex-col items-center justify-between hover:transform hover:scale-[1.05] transition-all duration-300 ease-in-out cursor-pointer',
            !itemSubMenu.providerId &&
              'grayscale cursor-not-allowed opacity-50',
          )}>
          <div className="relative w-full h-full overflow-hidden mt-1.5">
            <Image
              src={itemSubMenu.iconMenu || itemSubMenu.icon}
              alt={itemSubMenu.key}
              fill
              className={cn(
                'object-cover transition-opacity duration-300',
                itemSubMenu.iconMenuHover ? 'group-hover/item:opacity-0' : '',
              )}
            />
            {itemSubMenu.iconMenuHover && (
              <Image
                src={itemSubMenu.iconMenuHover}
                alt={`${itemSubMenu.key} hover`}
                fill
                className="object-cover opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 scale-[1.08]"
              />
            )}
          </div>
        </div>
      );
    case 'lottery':
      return (
        <div
          onClick={() => {
            if (!itemSubMenu.providerId) return;
            if (itemSubMenu.haveDetail) {
              router.push('/live-casino/' + itemSubMenu.key);
            } else {
              launchMenuGame(itemSubMenu);
            }
          }}
          className={cn(
            'group/item relative w-[8.3333vw] h-[10.9896vw] flex flex-col items-center justify-between hover:transform hover:scale-[1.05] transition-all duration-300 ease-in-out cursor-pointer',
            !itemSubMenu.providerId &&
              'grayscale cursor-not-allowed opacity-50',
          )}>
          <div className="relative w-full h-full overflow-hidden">
            <Image
              src={itemSubMenu.icon}
              alt={itemSubMenu.key}
              fill
              className={cn(
                'object-contain transition-opacity duration-300',
                itemSubMenu.icon_hover ? 'group-hover/item:opacity-0' : '',
              )}
            />
            {itemSubMenu.icon_hover && (
              <Image
                src={itemSubMenu.icon_hover}
                alt={`${itemSubMenu.key} hover`}
                fill
                className="object-contain opacity-0 group-hover/item:opacity-100 transition-opacity duration-300"
              />
            )}
          </div>
        </div>
      );
    case 'cock-fight':
      return (
        <div
          onClick={() => {
            launchMenuGame(itemSubMenu);
          }}
          className={cn(
            'group/item relative w-[8.3333vw] h-[10.9896vw] flex flex-col items-center justify-between hover:transform hover:scale-[1.05]  transition-all duration-300 ease-in-out cursor-pointer',
            !itemSubMenu.providerId &&
              'grayscale cursor-not-allowed opacity-50',
          )}>
          <div className="relative w-full h-full mt-2">
            <Image
              src={itemSubMenu.image}
              alt={itemSubMenu.key}
              fill
              className={cn(
                'object-contain transition-opacity duration-500 ease-in-out',
                itemSubMenu.icon_hover ? 'group-hover/item:opacity-0' : '',
              )}
            />
            {itemSubMenu.icon_hover && (
              <Image
                src={itemSubMenu.icon_hover}
                alt={`${itemSubMenu.key} hover`}
                fill
                className="object-contain opacity-0 group-hover/item:opacity-100 transition-opacity duration-500 ease-in-out"
              />
            )}
          </div>
        </div>
      );
    default:
      return <></>;
  }
};

export default Header;
