'use client'

import { useIsMobile } from '@/hooks/use-mobile'
import { SidebarTrigger } from './ui/sidebar'

const AppTitle = () => {
  const isMobile = useIsMobile()

  return (
    <div>
      {isMobile ? (
        <div className="flex justify-between relative">
          <h1 className="text-xs font-medium w-full py-4 px-4 bg-red-500 text-white">
            Weather Station Monitoring | Petrochemical Plant Area A
          </h1>
          <SidebarTrigger className="absolute right-3 top-2.5 text-white">
            <div>Click here</div>
          </SidebarTrigger>
        </div>
      ) : (
        <h1 className="text-3xl py-4 px-4  bg-red-500 text-white">
          Weather Station Monitoring | Petrochemical Plant Area A
        </h1>
      )}
    </div>
  )
}

export default AppTitle
