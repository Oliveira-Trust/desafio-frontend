import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import userEvent from '@testing-library/user-event';
import {describe, it, expect, vi } from 'vitest';
import Header from '../../components/Header';
import { ButtonProps } from '../../types/button';

describe('Header', () => {
  it('renders title correctly', () => {
    render(<Header />)

    expect(screen.getByRole('heading', { name: /BTC Carteiras/i })).toBeInTheDocument();
  })

  it('renders button with the correct text', () => {
    render(<Header />)

    expect(screen.getByRole('button', { name: /Adicionar carteira/i })).toBeInTheDocument();
  })

  it('calls onClick function on Button component', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <div className="header">
        <h2 className="H2Bold">BTC Carteiras</h2>
        <button onClick={handleClick}>Adicionar Carteira</button>
      </div>
    )

    await user.click(
      screen.getByRole('button', { name: /Adicionar Carteira/i } )
    )
    expect(handleClick).toHaveBeenCalledTimes(1);

  })
})