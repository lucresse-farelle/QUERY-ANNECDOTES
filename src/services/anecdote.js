import axios from 'axios'

const baseUrl = '  http://localhost:3000/anecdotes'

export const getallAnecdotes = async () => {
  const response = await axios.get(baseUrl)
  return response.data
}

export const createAnecdote = async (newAnecdote) => {
  if (newAnecdote.content.length < 5) {
    throw new Error('Anecdote must have at least 5 characters.')
  }
  const response = await axios.post(baseUrl, newAnecdote)

  return response.data
}

export const updateAnecdote = async (anecdote) => {
  const response = await axios.put(`${baseUrl}/${anecdote.id}`, anecdote)
  return response.data
}
