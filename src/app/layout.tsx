import type { Metadata } from 'next';
import { Geist, Geist_Mono, Orbitron } from 'next/font/google';
import './globals.css';
import { ReactQueryClientProvider } from './providers/ReactQueryClientProvider';
import { AuthProvider } from './providers/AuthProvider';
import { getLocale, getMessages } from 'next-intl/server';
import React from 'react';
import Script from 'next/script';
import { NextIntlClientProvider } from 'next-intl';
import AddBankAccountModal from './components/dialog/AddBankAccount';
import { Toast } from './components/toast';
import LayoutWithHeader from './components/layout/LayoutWithHeader';
import LoadingGlobal from './components/dialog/LoadingGlobal';
import FloatingQuickMenu from './home/components/FloatingQuickMenu';
import FakeWithdrawFloat from './home/components/FakeWithdrawFloat';
import LuckyWheelPopup from './components/LuckyWheelPopup';
import LiveChatRouteControl from './components/LiveChatRouteControl';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const orbitron = Orbitron({
  variable: '--font-orbitron',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: 'Situs taruhan dan slot jackpot No.1 di Indonesia',
  description: 'Situs taruhan dan slot jackpot No.1 di Indonesia',
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();
  const liveChatLicenseRaw = process.env.NEXT_PUBLIC_LIVECHAT_LICENSE?.trim();
  const liveChatLicense =
    liveChatLicenseRaw && /^\d+$/.test(liveChatLicenseRaw)
      ? liveChatLicenseRaw
      : null;

  return (
    <html lang={locale} className="md:bg-[#111111] bg-[#060606] ">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${orbitron.variable} antialiased md:bg-[#111111] bg-[#060606] no-scrollbar`}>
        <ReactQueryClientProvider>
          <NextIntlClientProvider messages={messages}>
            <AuthProvider>
              <LayoutWithHeader>{children}</LayoutWithHeader>
              <LuckyWheelPopup />
              <FakeWithdrawFloat />
              <FloatingQuickMenu />
              <LoadingGlobal />
              <AddBankAccountModal />
              {liveChatLicense ? (
                <Script id="livechat-widget" strategy="afterInteractive">{`
                window.__lc = window.__lc || {};
                window.__lc.license = ${JSON.stringify(liveChatLicense)};
                window.__lc.hide_default_launcher = true;
                window.__lc.integration_name = "manual_onboarding";
                window.__lc.product_name = "livechat";
                (function(n,t,c){
                  function i(n){return e._h?e._h.apply(null,n):e._q.push(n)}
                  var e={_q:[],_h:null,_v:"2.0",on:function(){i(["on",c.call(arguments)])},once:function(){i(["once",c.call(arguments)])},off:function(){i(["off",c.call(arguments)])},get:function(){if(!e._h)throw new Error("[LiveChatWidget] You can't use getters before load.");return i(["get",c.call(arguments)])},call:function(){i(["call",c.call(arguments)])},init:function(){var n=t.createElement("script");n.async=!0,n.type="text/javascript",n.src="https://cdn.livechatinc.com/tracking.js",t.head.appendChild(n)}};
                  if(!n.__lc.asyncInit) e.init();
                  n.LiveChatWidget=n.LiveChatWidget||e;
                }(window,document,[].slice));
              `}</Script>
              ) : null}
              <LiveChatRouteControl />
              {liveChatLicense ? (
                <noscript>
                  <a
                    href={`https://www.livechat.com/chat-with/${liveChatLicense}/`}
                    rel="nofollow"
                  >
                    Chat with us
                  </a>
                  , powered by{' '}
                  <a
                    href="https://www.livechat.com/?welcome"
                    rel="noopener nofollow"
                    target="_blank"
                  >
                    LiveChat
                  </a>
                </noscript>
              ) : null}
              <Toast
                configProps={{
                  position: 'top-center',
                  reverseOrder: false,
                  toastOptions: { duration: 2000 },
                }}
              />
            </AuthProvider>
          </NextIntlClientProvider>
        </ReactQueryClientProvider>
      </body>
    </html>
  );
}
