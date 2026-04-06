'use client'

import Image from 'next/image'
import { useRef, useEffect, useState } from 'react'
import { useNotifications } from '../logic/useNotifications'
import TextGradient from '@/app/components/TextGradient'

// Tạm fix cứng UI, bật lại API thì bỏ comment dòng dưới và comment dòng fallback
const FALLBACK_NOTIFICATIONS = [{ description: 'Pasti Dibayar Berapapun Kemenang' }]

export default function NotificationBar() {
  // const { notifications } = useNotifications()
  const notifications = FALLBACK_NOTIFICATIONS
  const marqueeRef = useRef<HTMLDivElement>(null)
  const [marqueeSpeed, setMarqueeSpeed] = useState('100s')

  useEffect(() => {
    if (marqueeRef.current) {
      const width = marqueeRef.current.scrollWidth / 2
      const pixelsPerSecond = 50
      const duration = width / pixelsPerSecond
      setMarqueeSpeed(`${duration}s`)
    }
  }, [notifications])

  if (notifications && notifications.length > 0) {
    return (
      <section 
        className="md:py-[9px] md:h-10 bg-[#ECF4FC] py-[12px] h-[40px] w-full overflow-hidden"
        style={{ '--marquee-speed': marqueeSpeed } as React.CSSProperties}
      >
        <style jsx>{`
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          .animate-marquee {
            animation: marquee var(--marquee-speed) linear infinite;
          }
        `}</style>

        <div className="flex mx-auto w-full h-full">
          <div
            ref={marqueeRef}
            className="animate-marquee flex whitespace-nowrap flex-shrink-0"
          >
            {Array(6)
              .fill(notifications)
              .flat()
              .map((item, index) => (
                <div className="flex items-center gap-2 px-10" key={index}>
                  <Image
                    src="https://cdn-du.testingsystem.xyz/asset/icons/announcement.svg"
                    alt="info"
                    width={22}
                    height={22}
                    priority
                    className='md:w-[22px] md:h-[22px] w-[16px] h-[16px]'
                  />
                  <TextGradient className="text-sm !from-[#000] !to-black text-center whitespace-nowrap">
                    {item.description}
                  </TextGradient>
                </div>
              ))}
          </div>
          <div className="animate-marquee flex whitespace-nowrap flex-shrink-0">
            {Array(6)
              .fill(notifications)
              .flat()
              .map((item, index) => (
                <div className="flex items-center gap-2 px-10" key={index}>
                  <Image
                    src="https://cdn-du.testingsystem.xyz/asset/icons/announcement.svg"
                    alt="info"
                    width={22}
                    height={22}
                    priority
                    className='md:w-[22px] md:h-[22px] w-[16px] h-[16px]'
                  />
                  <TextGradient className="text-sm !from-[#FFF29C] !to-white text-center whitespace-nowrap">
                    {item.description}
                  </TextGradient>
                </div>
              ))}
          </div>
        </div>
      </section>
    )
  }

  return <></>
}