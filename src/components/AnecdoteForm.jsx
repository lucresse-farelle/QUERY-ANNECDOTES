import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  getallAnecdotes,
  createAnecdote,
  updateAnecdote,
} from '../services/anecdote'

import { useNotification } from './NotificationContext'

const AnecdoteForm = () => {
  const queryClient = useQueryClient()
  const [, dispatch] = useNotification()

  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: getallAnecdotes,
    retry: false,
  })

  const anecdotes = result.data

  // Mutation pour créer une anecdote
  const newmutationAnecdote = useMutation({
    mutationFn: createAnecdote,
    onSuccess: (newAnecdote) => {
      const anecdotes = queryClient.getQueryData(['anecdotes'])

      console.log(anecdotes)
      queryClient.setQueryData(['anecdotes'], anecdotes.concat(newAnecdote))
      dispatch({
        type: 'SET_NOTIFICATION',
        payload: `Anecdote "${newAnecdote.content}" added!`,
      })
      setTimeout(() => {
        dispatch({ type: 'CLEAR_NOTIFICATION' })
      }, 5000)
    },

    onError: (error) => {
      //  lire le message du serveur si disponible
      const errorMessage =
        error.response?.data?.error ||
        'Anecdote must have at least 5 characters.'

      dispatch({
        type: 'SET_NOTIFICATION',
        payload: ` Error: ${errorMessage}`,
      })
      setTimeout(() => {
        dispatch({ type: 'CLEAR_NOTIFICATION' })
      }, 5000)
    },
  })

  const onCreate = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    event.target.anecdote.value = ''
    newmutationAnecdote.mutate({ content, votes: 0 })
  }

  const voteMutation = useMutation({
    mutationFn: updateAnecdote,
    onSuccess: (updatedAnecdote) => {
      const anecdotes = queryClient.getQueryData(['anecdotes'])
      queryClient.setQueryData(
        ['anecdotes'],
        anecdotes.map((a) =>
          a.id === updatedAnecdote.id ? updatedAnecdote : a
        )
      )
      dispatch({
        type: 'SET_NOTIFICATION',
        payload: `Anecdote "${updatedAnecdote.content}" Voted!`,
      })
      setTimeout(() => {
        dispatch({ type: 'CLEAR_NOTIFICATION' })
      }, 5000)
    },
  })

  const handleVote = (anecdote) => {
    voteMutation.mutate({ ...anecdote, votes: anecdote.votes + 1 })
  }

  if (result.isLoading) {
    return <div>Loading anecdotes...</div>
  }

  if (result.isError) {
    return <div>Service not available due to problems in server</div>
  }

  return (
    <>
      <div>
        <h3>create new</h3>
        <form onSubmit={onCreate}>
          <input name='anecdote' />
          <button type='submit'>create</button>
        </form>
      </div>

      <div>
        {anecdotes.map((anecdote) => (
          <div key={anecdote.id}>
            <div>{anecdote.content}</div>
            <div>
              has {anecdote.votes}
              <button onClick={() => handleVote(anecdote)}>vote</button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default AnecdoteForm
