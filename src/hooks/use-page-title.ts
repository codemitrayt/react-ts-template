import { useEffect } from 'react'

interface UsePageTitleProps {
  title: string
}

const usePageTitle = ({ title }: UsePageTitleProps): void => {
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = title
    }
  }, [title])
}

export default usePageTitle
