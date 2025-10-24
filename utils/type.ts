export interface GlobalStateType {
  initialLogin?: boolean
}

export interface GlobalState {
  isLogin: boolean
  setIsLogin: React.Dispatch<React.SetStateAction<boolean>>
}
