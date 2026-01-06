import { render, screen, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import UsersComponent from '../components/fetchData'

describe('UsersComponent', () => {
  beforeEach(() => {
    global.fetch = jest.fn()
    jest.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    jest.restoreAllMocks()
    jest.resetAllMocks()
  })

  test('renders users returned by API', async () => {
    const fakeUsers = [
      { id: 1, firstName: 'John', lastName: 'Doe', email: 'john@example.com', phone: '123' },
      { id: 2, firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com', phone: '456' },
    ]

    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ users: fakeUsers }),
    })

    render(<UsersComponent />)

    expect(await screen.findByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('Email: john@example.com')).toBeInTheDocument()
    expect(screen.getByText('Phone: 123')).toBeInTheDocument()
    expect(await screen.findByText('Jane Smith')).toBeInTheDocument()
  })

  test('handles fetch rejection without throwing', async () => {
    global.fetch.mockRejectedValueOnce(new Error('Network error'))

    render(<UsersComponent />)

    await waitFor(() => {
      expect(screen.queryByText('John Doe')).not.toBeInTheDocument()
    })

    expect(console.error).toHaveBeenCalled()
  })

  test('handles non-ok response and logs error', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, status: 500, statusText: 'Server Error' })

    render(<UsersComponent />)

    await waitFor(() => {
      expect(console.error).toHaveBeenCalled()
    })
  })

  test('calls fetch with correct url', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, json: async () => ({ users: [] }) })

    render(<UsersComponent />)

    await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(1))
    expect(global.fetch.mock.calls[0][0]).toBe('https://dummyjson.com/users')
  })
})
