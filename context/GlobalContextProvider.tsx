'use client'

import { GlobalState, GlobalStateType } from '@/utils/type'
import React, { createContext, useContext, useState, ReactNode } from 'react'

const GlobalContext = createContext<GlobalState | null>(null)

export const useGlobalContext = () => {
  const context = useContext(GlobalContext)
  if (!context) {
    throw new Error('useGlobalContext must be used within a GlobalProvider')
  }
  return context
}

interface GlobalProviderProps extends GlobalStateType {
  children: ReactNode
}

export const GlobalContextProvider: React.FC<GlobalProviderProps> = ({
  children,
  initialLogin = false,
}) => {
  const [isLogin, setIsLogin] = useState(initialLogin)

  return (
    <GlobalContext.Provider
      value={{
        isLogin,
        setIsLogin,
      }}
    >
      {children}
    </GlobalContext.Provider>
  )
}
