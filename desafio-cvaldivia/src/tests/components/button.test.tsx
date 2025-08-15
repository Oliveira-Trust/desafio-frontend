import { render, screen } from '@testing-library/react';
// import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import Button from '../../components/Button/Button';
import { describe, expect, it, } from 'vitest';

describe('Button component', () => {
  it('renders with the correct text', () => {
    render(<Button size="base" background="azul" color="text-white" border text='Adicionar' />)

    expect(screen.getByRole('button', { name: /adicionar/i })).toBeInTheDocument();
  })

  it('applies correct classes from props', () => {
    render(<Button text='Clique' background="azul" color="white" size="base" border={true} />)

    const button = screen.getByRole('button', { name: /clique/i })

    expect(button).toHaveClass('btn-base');
    expect(button).toHaveClass('bg-azul');
    expect(button).toHaveClass('text-white');
    expect(button).toHaveClass('btn-border');
  })

  it('does not have border class when border is false', () => {
    render(<Button text='Clique' background="azul" color="white" size="base" border={false} />);

    const button = screen.getByRole('button', { name: /clique/i });

    expect(button).not.toHaveClass('btn-border');
  })
})