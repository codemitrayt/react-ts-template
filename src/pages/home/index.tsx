import { Button } from '@/components/ui/button'
import { pageTitle } from '@/constants'
import { usePageTitle } from '@/hooks'
import { CircleCheck } from 'lucide-react'
import { toast } from 'sonner'

const HomePage = () => {
  usePageTitle({ title: pageTitle.HOME_PAGE })
  return (
    <div className="h-full flex items-center justify-center">
      <Button
        onClick={() => {
          toast(
            <div className="flex items-center gap-1">
              <CircleCheck size={17} className="fill-green-600 text-white" />
              <span className="text-green-600">Success</span>
            </div>,
            {
              description: (
                <span className="text-green-600">
                  Sunday, December 03, 2023 at 9:00 AM
                </span>
              ),
            }
          )
        }}
      >
        Toast
      </Button>
    </div>
  )
}

export default HomePage
