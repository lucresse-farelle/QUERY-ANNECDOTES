import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import { NotificationContextProvider } from './components/NotificationContext'

const App = () => {
  return (
    <NotificationContextProvider>
      <div>
        <h3>Anecdote app</h3>
        <Notification />

        <AnecdoteForm />
      </div>
    </NotificationContextProvider>
  )
}

export default App
