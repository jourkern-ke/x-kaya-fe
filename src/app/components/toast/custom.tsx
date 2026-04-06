import { toast } from 'react-hot-toast'
import * as Toast from './index'

interface CustomToastType {
  success: (msg: string) => void
  error: (msg: string) => void
  info: (msg: string) => void
  warning: (msg: string) => void
  copy: (msg: string) => void
}

export const toastCustom: CustomToastType = {
  success: msg =>
    toast.custom(props => (
      <Toast.ToastSuccess
        {...props}
        message={msg}
      />
    )),
  error: msg =>
    toast.custom(props => (
      <Toast.ToastError
        {...props}
        message={msg}
      />
    )),
  info: msg =>
    toast.custom(props => (
      <Toast.ToastInfo
        {...props}
        message={msg}
      />
    )),
  warning: msg =>
    toast.custom(props => (
      <Toast.ToastWarning
        {...props}
        message={msg}
      />
    )),
  copy: msg =>
    toast.custom(props => (
      <Toast.ToastCopy
        {...props}
        message={msg}
      />
    )),
}