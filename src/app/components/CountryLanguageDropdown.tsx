'use client';
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { FaChevronDown } from 'react-icons/fa6';
import { useLanguageStore, LANGS } from '../zustand/languageStore';
import { useRouter } from 'next/navigation';

const CountryLanguageDropdown: React.FC = () => {
  const [open, setOpen] = useState(false);
  const { currentLang, setCurrentLang } = useLanguageStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    // Rehydrate the store from localStorage on mount to sync with cookie
    (useLanguageStore as any).persist?.rehydrate?.();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleChange = (code: string) => {
    setCurrentLang(code, () => {
      router.refresh();
      window.location.reload();
    });
    setOpen(false);
  };

  const selected = LANGS.find((l) => l.code === currentLang) || LANGS[0];

  if (!mounted) return null;

  return (
    <div className="relative block" ref={containerRef}>
      {/* Trigger button */}
      <button
        className="flex items-center gap-1.5 px-2 h-auto min-h-8 rounded-full border border-[#0095E6] bg-[#fff] cursor-pointer hover:border-[#0095E6] transition-colors"
        onClick={() => setOpen((v) => !v)}>
        <Image
          src={selected.flag}
          alt={selected.label}
          width={22}
          height={22}
          className="rounded-full object-cover flex-shrink-0 shadow-md"
        />
        <FaChevronDown
          className={`w-3 h-3 text-[#0095E6] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-[180px] md:w-[220px] rounded-lg bg-[#111111] shadow-xl z-50 overflow-hidden border border-[#2a2a2a]">
          <div className="min-h-[280px] md:min-h-[420px] max-h-[60vh] overflow-y-auto">
            {LANGS.map((lang) => {
              const isSelected = lang.code === currentLang;
              return (
                <button
                  key={lang.code}
                  className={`flex cursor-pointer items-center w-full px-4 py-3 gap-3 transition-colors ${
                    isSelected ? 'bg-[#2a2a2a]' : 'hover:bg-[#1e1e1e]'
                  }`}
                  onClick={() => handleChange(lang.code)}>
                  <Image
                    src={lang.flag}
                    alt={lang.label}
                    width={32}
                    height={32}
                    className="rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex flex-col items-start text-left">
                    <span
                      className={`text-xs md:text-sm font-semibold leading-tight ${
                        isSelected ? 'text-[#FDD250]' : 'text-white'
                      }`}>
                      {lang.label}
                    </span>
                    <span className="text-xs text-gray-400 leading-tight">
                      {lang.subLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default CountryLanguageDropdown;
