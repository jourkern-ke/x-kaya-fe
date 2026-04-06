'use client'
import { cn } from '@/app/utils/utils'
import {
    Toast as ReactToast,
    toast,
    ToastBar,
    Toaster,
    ToasterProps,
  } from 'react-hot-toast'
  import { FaCheck } from 'react-icons/fa'
  import { IoMdClose } from 'react-icons/io'
  import { MdFileCopy, MdInfo } from 'react-icons/md'
  import { TiWarning } from 'react-icons/ti'
  
  interface ToastProps {
    configProps: ToasterProps
  }
  
  export const Toast = (props: ToastProps) => {
    return (
      <Toaster {...props.configProps}>
        {t => (
          <ToastBar toast={t}>
            {({ icon, message }) => (
              <div className="flex items-center">
                {icon}
                {message}
                {t.type !== 'loading' && (
                  <div
                    className="h-4 cursor-pointer"
                    onClick={() => toast.dismiss(t.id)}
                  >
                    <IoMdClose />
                  </div>
                )}
              </div>
            )}
          </ToastBar>
        )}
      </Toaster>
    )
  }
  
  export const ToastCustom = (props: ReactToast) => {
    return (
      <ToastBar
      toast={{
        ...props,
        className: cn(
          '!max-w-[90%] mt-[20px]',
          "bg-[#FFFFFF33] border-[#0085CC]",
          'border',
          '!py-[3px] !px-[3px]',
          '!rounded-full',
          'shadow-lg',
          'text-white',
          props.className
        ),
      }}
      >
        {({ icon, message }) => (
          <div className="flex items-center justify-between w-full ">
          {/* Icon and Message */}
          <div className="flex items-center gap-0 flex-1 min-w-0">
            {icon}
            <div className="text-[16px] font-normal text-black truncate pr-2 leading-none">
              {message}
            </div>
          </div>
          
          {/* Close Button */}
          {/* {props.type !== 'loading' && (
            <button
              onClick={() => toast.dismiss(props.id)}
              className="ml-3 flex-shrink-0  hover:bg-gray-700 rounded transition-colors"
              aria-label="Close notification"
            >
              <MdClose size={16} className="text-gray-300 hover:text-white" />
            </button>
          )} */}
        </div>
        )}
      </ToastBar>
    )
  }
  
  export const ToastSuccess = (props: ReactToast) => {
    return (
      <ToastCustom
      icon={
        <div className="flex w-10 h-10 items-center justify-center rounded-full bg-green-500  flex-shrink-0 ">
          <FaCheck className="text-white text-sm" />
        </div>
      }
      {...props}
      className={cn(
        '!bg-[#FFFFFF33] h-fit', 
        '!border border-[#FFF9C980]',
        'text-white',
        'rounded-full px-0 py-0',
        'font-medium text-sm',
        props.className
      )}
      style={{
        backdropFilter: 'blur(200px)', 
        WebkitBackdropFilter: 'blur(200px)', 
      }}
    />
    )
  }
  
  export const ToastError = (props: ReactToast) => {
    return (
      <ToastCustom
      icon={
        <div className="flex w-10 h-10 items-center justify-center rounded-full bg-red-500 flex-shrink-0">
          <IoMdClose className="text-white text-sm" />
        </div>
      }
      {...props}
      className={cn(
        '!bg-[#FFFFFF33]', 
        '!border border-[#FFF9C980]',
        'text-white',
        'rounded-full px-0 py-0',
        'backdrop-blur',
        'font-medium text-sm',
        props.className
      )}
      style={{
        backdropFilter: 'blur(200px)', 
        WebkitBackdropFilter: 'blur(200px)', 
      }}
    />
    )
  }
  
  export const ToastWarning = (props: ReactToast) => {
    return (
      <ToastCustom
        icon={
          <TiWarning
            size={20}
            className="text-tone-yellow-1"
          />
        }
        {...props}
      />
    )
  }
  
  export const ToastInfo = (props: ReactToast) => {
    return (
      <ToastCustom
        icon={
          <MdInfo
            size={20}
            className="text-tone-blue-1"
          />
        }
        {...props}
      />
    )
  }
  export const ToastCopy = (props: ReactToast) => {
    return (
      <ToastCustom
        icon={
          <MdFileCopy
            size={25}
            className="text-blue"
          />
        }
        {...props}
        className="!bg-[#EEF4FF] text-xl font-600 !text-black"
      />
    )
  }