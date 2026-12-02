import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import App from './App'

describe('App', () => {
  it('increments the counter when the button is clicked', () => {
    render(<App />)

    const counterButton = screen.getByRole('button', { name: 'Count is 0' })

    fireEvent.click(counterButton)

    expect(screen.getByRole('button', { name: 'Count is 1' })).toBeInTheDocument()
  })
})
