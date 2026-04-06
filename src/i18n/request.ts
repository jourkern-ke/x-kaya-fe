import { getRequestConfig } from 'next-intl/server';
import { cookies } from 'next/headers';

const VALID_LANGS = [
  'en',
  'id',
  'ko',
  'zh-CN',
  'ja',
  'th',
  'my',
  'km',
  'hi',
  'ta',
  'te',
  'bn',
  'pt',
];

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  const cookieLang = cookieStore.get('lang')?.value;
  const locale =
    cookieLang && VALID_LANGS.includes(cookieLang) ? cookieLang : 'id';

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
