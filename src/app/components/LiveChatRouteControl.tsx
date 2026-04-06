'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useIsMobile } from './login/useIsMobile';

type LiveChatWidgetApi = {
  call?: (method: 'maximize' | 'minimize') => void;
  on?: (event: 'ready', callback: () => void) => void;
};

declare global {
  interface Window {
    LiveChatWidget?: LiveChatWidgetApi;
    __liveChatKeepOpenUntil?: number;
  }
}

export default function LiveChatRouteControl() {
  const isMobile = useIsMobile();
  const shouldHideRef = useRef(false);

  const shouldHideOnRoute = useMemo(
    () => isMobile,
    [isMobile],
  );

  useEffect(() => {
    shouldHideRef.current = shouldHideOnRoute;
  }, [shouldHideOnRoute]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const className = 'livechat-force-hide';

    if (shouldHideOnRoute) {
      document.documentElement.classList.add(className);
    } else {
      document.documentElement.classList.remove(className);
    }

    return () => {
      document.documentElement.classList.remove(className);
    };
  }, [shouldHideOnRoute]);

  useEffect(() => {
    const applyVisibility = () => {
      const widget = window.LiveChatWidget;
      if (!widget?.call) return false;

      const keepOpenUntil = window.__liveChatKeepOpenUntil || 0;
      if (Date.now() < keepOpenUntil) {
        widget.call('maximize');
        return true;
      }

      if (shouldHideRef.current) {
        widget.call('minimize');
      } else {
        widget.call('minimize');
      }
      return true;
    };

    applyVisibility();
    const t1 = window.setTimeout(applyVisibility, 300);
    const t2 = window.setTimeout(applyVisibility, 1000);
    const intervalId = window.setInterval(() => {
      if (shouldHideRef.current) {
        applyVisibility();
      }
    }, 1200);

    window.LiveChatWidget?.on?.('ready', applyVisibility);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearInterval(intervalId);
    };
  }, [shouldHideOnRoute]);

  return null;
}
