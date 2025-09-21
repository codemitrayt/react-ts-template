import { pageTitle } from '@/constants'
import { usePageTitle } from '@/hooks'

const HomePage = () => {
  usePageTitle({ title: pageTitle.HOME_PAGE })

  return (
    <div className="bg-blue-200 h-full flex items-center justify-center">
      Home Page
    </div>
  )
}

export default HomePage
