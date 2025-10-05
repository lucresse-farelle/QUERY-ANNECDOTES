import { createContext, useReducer, useContext } from 'react'

const NotificationContext = createContext()

// --- Reducer ---
const notificationReducer = (state, action) => {
  switch (action.type) {
    case 'SET_NOTIFICATION':
      return action.payload
    case 'CLEAR_NOTIFICATION':
      return ''
    default:
      return state
  }
}

// --- Provider ---
export const NotificationContextProvider = ({ children }) => {
  const [notification, dispatch] = useReducer(notificationReducer, '')

  return (
    <NotificationContext.Provider value={[notification, dispatch]}>
      {children}
    </NotificationContext.Provider>
  )
}

// --- Custom Hook pour accéder facilement au contexte ---
export const useNotification = () => useContext(NotificationContext)
