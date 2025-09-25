import type { RootState } from '@/store'
import { useSelector } from 'react-redux'

const useAuth = () => {
  return useSelector((state: RootState) => state.auth)
}

export default useAuth
