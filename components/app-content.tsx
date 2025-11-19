import { ReactNode } from 'react'
import AppTitle from './app-title'

type Props = {
  children: ReactNode
}

const AppContent = (props: Props) => {
  return (
    <main className="w-screen">
      <AppTitle />
      <div className="flex p-4 overflow-y-auto">{props.children}</div>
    </main>
  )
}

export default AppContent
