import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Hub } from '@/routes/Hub'
import { STEAM_URL } from '@/routes/Rapids'

function openGames() {
  render(<MemoryRouter><Hub /></MemoryRouter>)
  fireEvent.click(screen.getByRole('button', { name: /just here for the games/i }))
}

function playLinkFor(title) {
  const row = screen.getByText(title).parentElement
  return within(row).getByRole('link', { name: /play/i })
}

describe('Hub games dropdown', () => {
  it('lists Rapid Raccoons with a play link to its Steam page', () => {
    openGames()
    const link = playLinkFor('Rapid Raccoons')
    expect(link).toHaveAttribute('href', STEAM_URL)
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('still lists the games hosted on the site', () => {
    openGames()
    expect(playLinkFor('Buy the Sea')).toHaveAttribute('href', '/games/buythesea/')
    expect(playLinkFor('Stars in the Void')).toHaveAttribute('href', '/games/starsinthevoid/')
    expect(playLinkFor('Countries of the World')).toHaveAttribute('href', '/games/countriesgame/')
    expect(playLinkFor('firstGame')).toHaveAttribute('href', '/games/firstgame/')
  })
})
