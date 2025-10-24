'use client'

import { useGlobalContext } from '@/context/GlobalContextProvider'

export default function Home() {
  const { isLogin } = useGlobalContext()
  return (
    <div className="w-full h-full flex items-center justify-center">
      Next Context: {isLogin + ''}
    </div>
  )
}
