import React, { useEffect, useRef, useState } from 'react';
import Table from '@/app/components/Table';
import { useTranslations } from 'next-intl';
import { FaChevronDown, FaChevronLeft } from 'react-icons/fa';
import Button from '@/app/components/Button';
import { FaChevronRight } from 'react-icons/fa6';
import SelectTransactionTypeModal from './deposit/bottomSheetMobile/SelectTransactionTypeModal';
import SelectStatusModal from './deposit/bottomSheetMobile/SelectStatusModal';
import useTransactionHistory from '@/app/hooks/useTransactionHistory';
import { useRouter } from 'next/navigation';
import { useIsMobile } from '@/app/components/login/useIsMobile';
import { cn } from '@/app/utils/utils';
import { usePaginationDisplay } from '@/app/hooks/usePaginationDisplay';
import TextGradient from '@/app/components/TextGradient';

export default function TransactionHistory() {
  const t = useTranslations('userInfo.transactionHistory');
  const router = useRouter();
  const isMobile = useIsMobile();

  const transactionTypes = [
    {
      name: t('filters.all'),
      value: undefined,
    },
    {
      name: t('transactionTypes.deposit'),
      value: 1,
    },
    {
      name: t('transactionTypes.withdraw'),
      value: 2,
    },
    {
      name: t('transactionTypes.minigame'),
      value: 8,
    },
  ];
  const statusList = [
    {
      name: t('filters.all'),
      value: undefined,
    },
    {
      name: t('status.waiting'),
      value: 3,
    },
    {
      name: t('status.successful'),
      value: 1,
    },
    {
      name: t('status.fail'),
      value: 2,
    },
  ];

  const {
    convertNumberToStatus,
    convertNumberToDirection,
    setFilter,
    filter,
    pagination,
    dataTable,
    pageNumbers,
    loading,
  } = useTransactionHistory();

  const paginationDisplay = usePaginationDisplay(
    pageNumbers.length,
    filter.page || 1,
    5
  );

  const [showTransactionFilterDropdown, setShowTransactionFilterDropdown] =
    useState(false);
  const [showStatusFilterDropdown, setShowStatusFilterDropdown] =
    useState(false);

  const transactionFilterRef = useRef<HTMLDivElement>(null);
  const statusFilterRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const columns = [
    {
      key: 'time',
      label: t('columns.time'),
      width: '20%',
    },
    {
      key: 'transactionId',
      label: t('columns.transactionId'),
      width: '20%',
    },
    {
      key: 'amount',
      label: t('columns.amount'),
      width: '20%',
      align: 'right' as const,
    },
    {
      key: 'transactionType',
      label: t('columns.transactionType'),
      width: '20%',
      align: 'center' as const,
    },
    {
      key: 'paymentMethod',
      label: t('columns.paymentMethod'),
      width: '20%',
      align: 'center' as const,
    },
    {
      key: 'status',
      label: t('columns.status'),
      width: '20%',
      align: 'left' as const,
      render: (value: string) => (
        <span
          className={`font-semibold ${
            value === t('status.successful')
              ? 'text-green-500'
              : value === t('status.fail')
              ? 'text-red-500'
              : 'text-gray-400'
          }`}>
          {value}
        </span>
      ),
    },
  ];

  const handleSelectType = (type: number | undefined) => {
    setFilter({ ...filter, direction: type, page: 1 });
    setShowTransactionFilterDropdown(false);
  };

  const handleSelectStatus = (status: number | undefined) => {
    setFilter({ ...filter, status: status, page: 1 });
    setShowStatusFilterDropdown(false);
  };

  const handleDepositNow = () => {
    router.push(isMobile ? 'deposit' : '/user-info?tab=deposit');
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && modalRef.current.contains(event.target as Node)) {
        return;
      }

      if (
        transactionFilterRef.current &&
        !transactionFilterRef.current.contains(event.target as Node)
      ) {
        setShowTransactionFilterDropdown(false);
      }
      if (
        statusFilterRef.current &&
        !statusFilterRef.current.contains(event.target as Node)
      ) {
        setShowStatusFilterDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <>
      <div className="md:space-y-6 space-y-3 m-3 md:m-0">
        <div className="flex md:flex-row flex-col justify-between items-start gap-[10px]">
          <div className="flex gap-3 md:w-fit w-full">
            <div
              className="relative md:flex-none flex-1 flex"
              ref={transactionFilterRef}>
              <button
                onClick={() => {
                  setShowTransactionFilterDropdown(
                    !showTransactionFilterDropdown
                  );
                }}
                className="flex md:text-[12px] text-[10px] md:w-fit w-full md:justify-start justify-between items-center md:gap-2 gap-1 bg-[#FFFFFF] border border-[#EBEBEB] text-gray-400 px-4 h-[36px] rounded-full hover:bg-[#EBEBEB] transition-colors">
                <span className="">{t('filters.transactionType')}</span>
                <div className="gap-2 flex items-center">
                  <span className="text-[#0095E6]">
                    {convertNumberToDirection(filter.direction || 0)}
                  </span>
                  <FaChevronDown />
                </div>
              </button>

              {showTransactionFilterDropdown && (
                <div className="absolute md:block hidden top-full left-0 right-0 bg-white border border-[#EBEBEB] rounded-lg mt-1 z-10 max-h-60 overflow-y-auto no-scrollbar">
                  {transactionTypes.map((type) => (
                    <div
                      key={type.name}
                      onClick={() => {
                        handleSelectType(type.value);
                      }}
                      className={cn(
                        `px-4 py-3 cursor-pointer hover:bg-[#EBEBEB] text-black text-sm`,
                        type.value === filter.direction ? 'bg-[#EBEBEB]' : ''
                      )}>
                      {type.name}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div
              className="relative md:flex-none flex-1 flex"
              ref={statusFilterRef}>
              <button
                onClick={() => {
                  setShowStatusFilterDropdown(!showStatusFilterDropdown);
                }}
                className="flex md:text-[12px] text-[10px] md:w-fit w-full md:justify-start justify-between items-center md:gap-2 gap-1 bg-[#FFFFFF] border rounded-full border-[#EBEBEB] text-gray-400 px-4 h-[36px]  hover:bg-[#EBEBEB] cursor-pointer transition-colors">
                <span className="">{t('filters.status')}</span>
                <div className="gap-2 flex items-center">
                  <span className="text-[#0095E6]">
                    {convertNumberToStatus(Number(filter.status) ?? -1)}
                  </span>
                  <FaChevronDown />
                </div>
              </button>

              {showStatusFilterDropdown && (
                <div className="absolute md:block hidden top-full left-0 right-0 bg-white border border-[#EBEBEB] rounded-lg mt-1 z-10 max-h-60 overflow-y-auto no-scrollbar shadown-md">
                  {statusList.map((status) => (
                    <div
                      key={status.name}
                      onClick={() => {
                        handleSelectStatus(status.value);
                      }}
                      className={cn(
                        `px-4 py-3 cursor-pointer hover:bg-[#EBEBEB] text-black text-sm`,
                        status.value === filter.status ? 'bg-[#EBEBEB]' : ''
                      )}>
                      {status.name}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className=" rounded-lg overflow-hidden bg-[#fff]">
          <Table
            columns={columns}
            data={dataTable}
            emptyMessage={t('emptyMessage')}
            emptySubMessage={t('emptySubMessage')}
            emptyActionText={t('depositNow')}
            onEmptyAction={handleDepositNow}
            loading={loading && dataTable.length === 0}
          />
        </div>

        {pageNumbers.length > 0 && filter?.page && (
          <div className="flex justify-center items-center gap-2 pt-2 flex-wrap">
            {filter.page > 1 && (
              <Button
                onClick={() => {
                  setFilter({ ...filter, page: (filter.page || 1) - 1 });
                }}
                variant="outline"
                className="flex items-center rounded-full flex-shrink-0  cursor-pointer !h-8 !w-8 gap-2">
                <FaChevronLeft size={16} />
              </Button>
            )}
            {paginationDisplay.map((page, index) =>
              page === '...' ? (
                <span
                  key={`ellipsis-${index}`}
                  className="h-8 min-w-6 px-1 flex items-center justify-center text-sm font-medium text-gray-400">
                  ...
                </span>
              ) : (
                <button
                  key={page}
                  onClick={() => setFilter({ ...filter, page: page })}
                  className={`h-8 w-8 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    filter.page === page
                      ? 'bg-[#EBEBEB] text-black'
                      : ' text-gray-400 hover:text-black'
                  }`}>
                  {page}
                </button>
              )
            )}
            {filter.page < pageNumbers.length && (
              <Button
                onClick={() => {
                  setFilter({ ...filter, page: (filter.page || 1) + 1 });
                }}
                variant="outline"
                className="flex items-center rounded-full flex-shrink-0  cursor-pointer !h-8 !w-8 gap-2">
                <FaChevronRight size={16} />
              </Button>
            )}
          </div>
        )}
      </div>
      <SelectTransactionTypeModal
        showModal={showTransactionFilterDropdown}
        setShowModal={setShowTransactionFilterDropdown}
        transactionTypes={transactionTypes}
        handleSelectType={handleSelectType}
        modalRef={modalRef}
      />
      <SelectStatusModal
        showModal={showStatusFilterDropdown}
        setShowModal={setShowStatusFilterDropdown}
        status={statusList}
        handleSelectStatus={handleSelectStatus}
        modalRef={modalRef}
      />
    </>
  );
}
