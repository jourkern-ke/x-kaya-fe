import React, { useState } from 'react';
import Table from '@/app/components/Table';
import { useTranslations } from 'next-intl';
import Button from '@/app/components/Button';
import TextGradient from '@/app/components/TextGradient';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6';
import useBettingHistory from '@/app/hooks/useBettingHistory';
import DateRangePicker from '@/components/date-picker/date-range-picker';
import { usePaginationDisplay } from '@/app/hooks/usePaginationDisplay';
import { useRouter } from 'next/navigation';
import { shortenString } from '@/lib/utils';
import { toastCustom } from '@/app/components/toast/custom';

export default function BettingHistory() {
  const t = useTranslations('userInfo.bettingHistory');
  const {
    setCurrentPage,
    currentPage,
    dataTable,
    pagination,
    date,
    loading,
    setDate,
  } = useBettingHistory();
  const router = useRouter();

  const paginationDisplay = usePaginationDisplay(
    pagination?.totalPages || 0,
    currentPage,
    5
  );

  const columns = [
    {
      key: 'time',
      label: t('columns.time'),
      width: '20%',
    },
    {
      key: 'betId',
      label: t('columns.betId'),
      width: '15%',
      render: (value: string) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            navigator.clipboard.writeText(value);
            toastCustom.success(t('copySuccess'));
          }}>
          <p className="block 2xl:hidden">{shortenString(value)}</p>
          <p className="hidden 2xl:block">{value}</p>
        </div>
      ),
    },
    {
      key: 'game',
      label: t('columns.game'),
      width: '20%',
    },
    {
      key: 'betAmount',
      label: t('columns.betAmount'),
      width: '15%',
      align: 'center' as const,
    },
    {
      key: 'winLose',
      label: t('columns.winLose'),
      width: '15%',
      align: 'center' as const,
      render: (value: string) => (
        <span
          className={`font-semibold ${
            value === 'Win'
              ? 'text-green-500'
              : value === 'Lose'
              ? 'text-red-500'
              : value === 'Cancel'
              ? 'text-zinc-500'
              : 'text-white'
          }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'rewards',
      label: t('columns.rewards'),
      width: '15%',
      align: 'right' as const,
    },
  ];

  const handleBetNow = () => {
    router.push('/home');
  };

  return (
    <div className="md:space-y-6 space-y-3 m-3 md:m-0 md:h-fit h-[calc(100vh-80px)] flex flex-col">
      {/* <div>
        <TextGradient className=" font-bold text-xl md:flex hidden">
          {t('title')}
        </TextGradient>
        <p className="text-white text-sm">
          {t('subtitle')}
        </p>
      </div> */}

      <DateRangePicker
        date={date}
        setDate={(date) => {
          console.log('date:hjere ', date);
          setDate(date);
        }}
      />

      <div className="rounded-lg overflow-hidden md:flex-none flex-1 bg-[#fff] w-full min-w-0">
        <Table
          columns={columns}
          data={dataTable}
          emptyMessage={t('emptyMessage')}
          emptySubMessage={t('emptySubMessage')}
          emptyActionText={t('betNow')}
          onEmptyAction={handleBetNow}
          loading={loading && dataTable.length === 0}
        />
      </div>

      {paginationDisplay.length > 0 && (
        <div className="flex justify-center items-center gap-2 pt-2 flex-wrap">
          {currentPage > 1 && (
            <Button
              onClick={() => setCurrentPage(currentPage - 1)}
              variant="outline"
              className="flex items-center rounded-full flex-shrink-0 cursor-pointer !h-8 !w-8 gap-2">
              <FaChevronLeft size={16} />
            </Button>
          )}

          {paginationDisplay.map((page, index) =>
            page === '...' ? (
              <span key={`ellipsis-${index}`} className="text-gray-400 px-2">
                ...
              </span>
            ) : (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`h-8 w-8 rounded-lg text-sm font-medium ${
                  currentPage === page
                    ? 'bg-[#FFEF9140] text-[#FFF29C]'
                    : 'text-gray-400 hover:text-white'
                }`}>
                {page}
              </button>
            )
          )}

          {currentPage < (pagination?.totalPages || 0) && (
            <Button
              onClick={() => setCurrentPage(currentPage + 1)}
              variant="solid-blue"
              className="flex items-center rounded-full flex-shrink-0 cursor-pointer !h-8 !w-8 gap-2">
              <FaChevronRight size={16} />
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
