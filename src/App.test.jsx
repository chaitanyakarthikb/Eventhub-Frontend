import { render, screen } from '@testing-library/react'
import App from './App'

describe('App Component', () => {
  it('should render the Hello world heading', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: /Hello world/i })
    ).toBeInTheDocument()
  })
})