'use client';

import React from 'react';
import Modal from './Modal';
import { useLoadingModalStore } from '@/app/zustand/loadingModalStore';

const LoadingGlobal: React.FC = () => {
  const { loading, setLoading } = useLoadingModalStore();

  return (
    <Modal
      className="bg-transparent"
      isMobileFullScreen={true}
      handleOpen={setLoading}
      open={loading}
      showCloseButton={false}
      modalTitle={null}
      modalInModal={false}
      closeOnOutsideClick={false}
      disableAutoFocus={true}>
      <div className="flex justify-center items-center overflow-hidden h-full">
        <div className="size-12 border-4 border-t-transparent border-[#f7f19684] rounded-full animate-spin" />
      </div>
    </Modal>
  );
};

export default LoadingGlobal;
