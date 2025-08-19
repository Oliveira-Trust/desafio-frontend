import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
// import userEvent from '@testing-library/user-event';
import Dashboard from '../../pages/Dashboard';
import { UsersService } from '../../services/users';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { userPagination } from '../../types/user';

vi.mock('../../services/users');

const mockUsers: userPagination = {
  first: 1,
  prev: null, 
  next: 2, 
  last: 5, 
  pages: 5, 
  items: 50, 
  data: [
    {id: "1", nome: 'Alice', sobrenome: 'Carvalho', email: 'alice@example.com', endereco: 'Rua Selva Alegra, 134', data_nascimento: "1996-01-03T14:28:31Z", data_abertura: "2018-05-16T15:50:23Z", valor_carteira: 3.83526236, endereco_carteira: "1Q956unZUz1RHVtUrZbEZSXgu65RLMF5h3"},
    {id: "2", nome: 'Michel', sobrenome: 'Troisgros', email: 'michel.troigros@example.com', endereco: 'Rua Alice, 534', data_nascimento: "1991-01-03T14:28:31Z", data_abertura: "2019-04-16T15:50:23Z", valor_carteira: 8.83526236, endereco_carteira: "9Q999unZUz1RHVtUrZbEZSXgu65RLMF5h3"}
  ]
}


describe('Dashboard', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  })

  it('shows loading state in first load', () => {
    
  })

  it('renders a users table after fetch from API', async () => {
    (UsersService.getUsers as vi.Mock).mockResolvedValueOnce(mockUsers);

    render(<Dashboard />)

    await waitFor(() => {
      expect(screen.getByText('Alice')).toBeInTheDocument();
      expect(screen.getByText('Michel')).toBeInTheDocument();
    })
  })
})