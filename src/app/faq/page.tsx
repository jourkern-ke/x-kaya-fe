'use client';

import Footer from '../components/Footer';
import Image from 'next/image';
import HeaderTitleMobile from '../components/HeaderTitleMobile';
import { useTranslations } from 'next-intl';
import TextGradientCenter from '../components/TextGradientCenter';

export default function FAQPage() {
  const t = useTranslations('aboutUs');

  const fallbackFaqTitle = 'PANDUAN PENDAFTARAN AKUN BARU';
  const fallbackFaqContent =
    '<p>Daftar akun Kora161 sekarang dan nikmati layanan taruhan online terkemuka di Eropa.</p><p>Dengan beragam pilihan hiburan, mulai dari taruhan olahraga hingga kasino, keno, dan ratusan permainan slot baru... beserta promosi besar-besaran.</p><p>Kami yakin akan memberikan Anda pengalaman luar biasa yang tak tertandingi oleh bandar taruhan lain.</p><h3><strong>Langkah 1: Di halaman utama Kora161, silakan klik bagian DAFTAR di pojok kanan atas layar.</strong></h3><h3><strong>Langkah 2: Isi semua detail.</strong></h3><ul><li><strong>• Nama Pengguna:</strong> Minimal 6 karakter.</li><li><strong>• Kata Sandi/Konfirmasi Kata Sandi:</strong> Minimal 6 karakter.</li><li><strong>• Nomor Telepon:</strong> Masukkan nomor telepon yang benar untuk verifikasi saat menarik dana.</li></ul><p>Silakan klik tombol DAFTAR. Dalam beberapa detik, sistem akan otomatis mendaftar dan memasukkan Anda ke akun Kora161 Anda.</p><p><strong>Catatan:</strong> Pastikan Anda cukup umur dan mampu bertanggung jawab saat mendaftar sebagai anggota di Kora161.</p>';

  const faqTitle = t.has('faq.registrationGuide.title')
    ? t('faq.registrationGuide.title')
    : fallbackFaqTitle;
  const faqContent = t.has('faq.registrationGuide.content')
    ? (t.raw('faq.registrationGuide.content') as string)
    : fallbackFaqContent;

  return (
    <>
      <div className="md:block hidden  overflow-x-hidden">
        <div className="min-h-screen bg-black text-white pt-[106px] flex flex-col bg-cover bg-bottom bg-no-repeat" style={{ backgroundImage: "url('/asset/images/bg_userinfo.png')" }}>
          <div className="w-2/3 mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="bg-transparent">
                  <div className="font-semibold text-[24px]  text-[#0095E6]">
                    {faqTitle}
                  </div>

                  <div className="prose prose-invert max-w-none mt-4">
                    <div
                      className="text-[#0D0D0D] leading-relaxed space-y-3  [&_h3_strong]:text-[#0D0D0D] [&_p_strong]:text-[#0D0D0D]   [&_li_strong]:text-[#0D0D0D]"
                      dangerouslySetInnerHTML={{ __html: faqContent }}
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="relative rounded-lg overflow-hidden shadow-2xl">
                  <Image
                    src="https://cdn-du.testingsystem.xyz/asset/about/registration-guide.webp"
                    alt="Big Bets Bigger Win"
                    width={1680}
                    height={2273}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      </div>

      <div className="md:hidden block">
        <HeaderTitleMobile title={t('header.registrationInstructions')} />

        <div className=" py-6 px-4 flex flex-col overflow-y-auto h-[calc(100vh-64px)]">
          <div className="font-semibold text-[24px] text-[#0095E6]">
            {faqTitle}
          </div>
          <div className="prose prose-invert max-w-none mt-4">
            <div
              className="text-[#0D0D0D] leading-relaxed space-y-4  [&_h3_strong]:text-[#0D0D0D] [&_p_strong]:text-[#0D0D0D]   [&_li_strong]:text-[#0D0D0D]"
              dangerouslySetInnerHTML={{ __html: faqContent }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
