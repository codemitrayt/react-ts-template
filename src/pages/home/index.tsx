import { pageTitle } from '@/constants'
import { usePageTitle } from '@/hooks'

import ReducerDemo from '@/syllabus/use-reducer'

const HomePage = () => {
  usePageTitle({ title: pageTitle.HOME_PAGE })
  return (
    <div className="h-full flex flex-col p-4">
      <ReducerDemo />
    </div>
  )
}

export default HomePage
