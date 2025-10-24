'use client'

import { GlobalStateType } from '@/utils/type'
import { GlobalContextProvider } from './GlobalContextProvider'
import React from 'react'

interface ClientProviderProps extends GlobalStateType {
  children: React.ReactNode
}

export default function ClientProvider({ children }: ClientProviderProps) {
  return <GlobalContextProvider>{children}</GlobalContextProvider>
}
