import axios from 'axios'
import { toast } from 'sonner'
import { TriangleAlert } from 'lucide-react'

import store from '@/store'
import { appEnv } from '@/constants'
import type { ReqMethod } from '@/types'
import { logout } from '@/store/slices/auth-slice'

export const performLogout = () => {
  store.dispatch(logout())
  window.location.href = '/'
}

export const axiosInstance = axios.create({
  baseURL: appEnv.BACKEND_BASE_URL,
})

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) performLogout()
    const message = error?.response?.data?.message
    toast(
      <div className="flex items-center gap-1 text-red-500">
        <TriangleAlert size={15} />
        <span>Error</span>
      </div>,
      {
        description: <span className="text-red-500">{message}</span>,
      }
    )
    return Promise.reject(error)
  }
)

interface Request {
  isFormData?: boolean
  url: string
  method: ReqMethod
  data?: any
  params?: any
  token?: string
}

const request = ({
  isFormData,
  url,
  data = {},
  params = {},
  token,
}: Request) => {
  return axiosInstance({
    url,
    method: '',
    headers: {
      'Content-Type': isFormData ? 'multipart/form-data' : 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    params,
    data,
  })
}

export default request
