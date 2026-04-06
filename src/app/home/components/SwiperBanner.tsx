"use client";

import Image from "next/image";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from 'swiper/react';
import type { CSSProperties } from 'react';
import 'swiper/scss';
import 'swiper/scss/navigation';
import 'swiper/scss/pagination';
import 'swiper/scss/autoplay';
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/providers/AuthProvider";
import FlipNumberJackpot from "./FlipNumberJackpot";





export default function SwiperBanner() {
  const router = useRouter();
  const { userInfo } = useAuth()

  const swiperStyle: CSSProperties & Record<string, string | number> = {
    '--swiper-navigation-color': '#0095E6',
    '--swiper-pagination-color': '#0095E6',
    '--swiper-pagination-bottom': '6px',
    '--theme-color': '#ffff',
    '--swiper-pagination-bullet-width': '12px',
    '--swiper-pagination-bullet-height': '6px',
    '--swiper-pagination-bullet-inactive-color': '#FFFFFF80',
    '--swiper-pagination-bullet-inactive-opacity': '1',
    '---swiper-pagination-bullet-active-width': '12px',
    '--swiper-pagination-bullet-horizontal-gap': '4px',
  };

  const swiperStyleMobile: CSSProperties & Record<string, string | number> = {
    '--swiper-navigation-color': '#ffff',
    '--swiper-pagination-color': '#0095E6',
    '--swiper-pagination-bottom': '2px',
    '--theme-color': '#ffff',
    '--swiper-pagination-bullet-width': '4px',
    '--swiper-pagination-bullet-height': '4px',
    '--swiper-pagination-bullet-inactive-color': '#FFFFFFBF',
    '--swiper-pagination-bullet-inactive-opacity': '1',
  };
  const banners = [
    // {
    //   id: 5,
    //   icon: "https://cdn-du.testingsystem.xyz/asset/banner/pragmatic_banner_desktop.png",
    //   onclick: () => {}
    // },
    // {
    //   id: 4,
    //   icon: "https://cdn-du.testingsystem.xyz/asset/welcome-banner-new1.png",
    //   // icon: "/asset/banner/welcome-banner-new1.png",
    //   onclick: () => {
    //     if (!userInfo) {
    //       router.push("/promotion")
    //     } else {
    //       router.push("/user-info?tab=deposit&method=bank")
    //     }
    //   }
    // },
    
    // {
    //   id: 1,
    //   icon: "https://cdn-du.testingsystem.xyz/asset/SuperJackpot_banner_desktop.png",
    //   onclick: () => {
    //     router.push("/slots")
    //   },
    //   description: <div className="absolute bottom-[46px] 3xl:bottom-8 left-1/2 transform -translate-x-1/2">
    //     {/* <FlipNumberJackpot /> */}
    //   </div>
    // },
    // {
    //   id: 2,
    //   icon: "https://cdn-du.testingsystem.xyz/asset/banner/cashback_banner.png",
    //   onclick: () => {
    //     if (!userInfo) {
    //       router.push("/promotion")
    //     } else {
    //       router.push("/user-info?tab=deposit&method=bank")
    //     }

    //   }
    // },
    {
      id: 3,
      icon: "/asset/banner/banner_mega_gacor.png",
      onclick: () => {
        router.push("/live-casino")
      }
    },
    
  ];

  const bannersMobile = [
    // {
    //   id: 5,
    //   icon: "https://cdn-du.testingsystem.xyz/asset/banner/pracmatic_banner_mobile.png",
    //   onclick: () => {}
    // },
    // {
    //   id: 4,
    //   icon: "/asset/banner/welcome-banner-new-mobile.png",
    //   onclick: () => {
    //     if (!userInfo) {
    //       router.push("/promotion")
    //     } else {
    //       router.push("/deposit")
    //     }
    //   }
    // },
    {
      id: 1,
      icon: "/asset/banner/mega_gacor_mobile.png",
      onclick: () => {
        router.push("/slots")
      },
      description: <div className="absolute bottom-[14px] max-[400px]:bottom-[14px] min-[400px]:bottom-[18px] left-1/2 transform -translate-x-1/2">
        {/* <FlipNumberJackpot className="text-[18px]" /> */}
      </div>
    },
    // {
    //   id: 2,
    //   icon: "https://cdn-du.testingsystem.xyz/asset/banner/cashback_banner_mobile.png",
    //   onclick: () => {
    //     if (!userInfo) {
    //       router.push("/promotion")
    //     } else {
    //       router.push("/deposit")
    //     }
    //   }
    // },
    {
      id: 3,
      icon: "/asset/banner/phanhoingay_banner_mobile.png",
      onclick: () => {
        router.push("/live-casino")
      }
    },
    
  ];

  return (
    <>
      <section className="banner-swiper relative md:flex hidden w-full bg-transparent overflow-hidden">
        <Swiper
          spaceBetween={0}
          slidesPerView={1}
          pagination={{ clickable: true }}
          scrollbar={{ draggable: true }}
          className="w-full "
          loop
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          modules={[Pagination, Navigation, Autoplay]}
          style={swiperStyle}
        >
          {
            banners.map((banner, index) => {
              return <SwiperSlide key={banner.id} onClick={banner.onclick} className="relative cursor-pointer">
                <Image
                  src={banner.icon}
                  alt="banner"
                  width={1920}
                  height={588}
                  className={
                    banner.id === 5
                      ? "w-full h-[280px] object-fill"
                      : "w-full h-[280px] object-cover"
                  }
                  priority={index === 0}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  sizes="(min-width: 1280px) 1200px, (min-width: 768px) 100vw, 100vw"
                  quality={70}
                />
                {/* {banner.description} */}
              </SwiperSlide>
            })
          }


        </Swiper>
      </section>
      <section className="banner-swiper relative flex md:hidden w-full bg-gradient-to-b from-gray-900 to-black overflow-hidden">
        <Swiper
          spaceBetween={0}
          slidesPerView={1}
          pagination={{ clickable: true }}
          scrollbar={{ draggable: true }}
          className="w-full "
          loop
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          modules={[Pagination, Navigation, Autoplay]}
          style={swiperStyleMobile}
        >
          {
            bannersMobile.map((banner, index) => {
              return <SwiperSlide key={banner.id} onClick={banner.onclick} className="relative cursor-pointer">
                <Image
                  src={banner.icon}
                  alt="banner"
                  width={1920}
                  height={588}
                  className="w-full h-auto object-contain"
                  priority={index === 0}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  sizes="(max-width: 767px) 100vw, 100vw"
                  quality={70}
                />
                {banner.description}
              </SwiperSlide>
            })
          }


        </Swiper>
        <style jsx global>{`
      .banner-swiper .swiper-pagination-bullet {
        border-radius: 9999px;
        transition: width 200ms ease, background-color 200ms ease;
      }
      .banner-swiper .swiper-pagination-bullet-active {
        width: 12px !important;
      }
      @media (min-width: 768px) {
        .banner-swiper .swiper-pagination-bullet-active {
          width: 12px !important;
        }
      }
    `}</style>
      </section>

    </>
  );
}