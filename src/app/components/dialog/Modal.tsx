import * as DialogPrimitive from '@radix-ui/react-dialog';
import { VariantProps, cva } from 'class-variance-authority';
import React, { ReactNode } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import { Dialog, DialogDescription, DialogTitle } from '.';
import { cn } from '@/app/utils/utils';

const modalVariant = cva(
  [
    'fixed md:left-[50%] top-[50%] md:translate-x-[-50%] translate-y-[-50%] z-[999]',
    'w-full shadow-lg md:rounded-[16px] p-4 md:max-w-max',
    ' ',
  ],
  {
    variants: {
      variant: {
        none: '',
        primary: '', // đã set bg ở trên
      },
      size: {
        none: '',
        sm: '',
        md: '',
        lg: '',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface IModal
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>,
    VariantProps<typeof modalVariant> {
  showCloseButton?: boolean;
  children: ReactNode;
  className?: string;
  overlayConfig?: React.ComponentPropsWithoutRef<
    typeof DialogPrimitive.Overlay
  >;
  open: boolean;
  handleOpen: (status: boolean) => void;
  handleClose?: () => void;
  isMobileFullScreen?: boolean;
  modalInModal?: boolean;
  modalTitle?: ReactNode;
  closeOnOutsideClick?: boolean;
  disableAutoFocus?: boolean;
}

const DialogPortal = ({ ...props }: DialogPrimitive.DialogPortalProps) => (
  <DialogPrimitive.Portal {...props} />
);
DialogPortal.displayName = DialogPrimitive.Portal.displayName;

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn('fixed inset-0 z-50 bg-black/70', className)}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

const Modal = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  IModal
>(
  (
    {
      children,
      open,
      handleOpen,
      handleClose,
      className,
      modalTitle,
      overlayConfig,
      variant,
      size,
      isMobileFullScreen = true,
      showCloseButton = true,
      modalInModal = true,
      closeOnOutsideClick = true,
      disableAutoFocus = false,
      ...rest
    },
    ref
  ) => (
    <Dialog onOpenChange={handleOpen} open={open}>
      <DialogPortal>
        <DialogOverlay className="z-[999]" {...overlayConfig} />
        <DialogPrimitive.Content
          // prevent bugs modal in modal or allow closing on outside click
          onPointerDownOutside={(e) => {
            if (modalInModal) {
              e.preventDefault();
              return;
            }
            if (closeOnOutsideClick) {
              handleOpen(false);
            } else {
              e.preventDefault();
            }
          }}
          onOpenAutoFocus={(e) =>
            (modalInModal || disableAutoFocus) && e.preventDefault()
          }
          ref={ref}
          className={cn(
            modalVariant({ variant, size, className }),
            isMobileFullScreen ? 'h-full pt-0 md:h-auto md:pt-0' : ''
          )}
          {...rest}>
          {modalTitle ? (
            <DialogTitle className="pt-4 text-center text-xl font-700 text-blue-coal-dark lg:text-2xl">
              {modalTitle}
            </DialogTitle>
          ) : (
            <DialogTitle></DialogTitle>
          )}
          {children}
          {showCloseButton ? (
            <AiOutlineClose
              onClick={(e) => {
                e.stopPropagation();
                handleClose && handleClose();
                handleOpen(false);
              }}
              className="focus:ring-ring absolute opacity-100 text-gray-400 right-4 top-4 size-5 cursor-pointer rounded-full bg-borders-2 p-[1px]  focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:pointer-events-none"
            />
          ) : null}
          <DialogDescription />
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  )
);

export default Modal;
