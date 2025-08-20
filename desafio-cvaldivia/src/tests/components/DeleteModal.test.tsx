import { render, screen, waitFor } from "@testing-library/react";
import DeleteModal from "../../components/Modal/DeleteModal";
import { expect, it, describe } from 'vitest';
import "@testing-library/jest-dom";

describe("DeleteModal", async () => {
  it('should render modal with title, texts, and buttons', () => {
    render(<DeleteModal />);
    screen.debug();

    // title
    expect(screen.getByRole('heading', { level: 3, name: 'Excluir carteira' })).toBeInTheDocument();

    // paragraphs
    expect(screen.getByText('Tem certeza que deseja excluir essa Carteira?')).toBeInTheDocument();
    expect(screen.getByText('Esta ação não poderá ser desfeita.')).toBeInTheDocument();
  })

  // buttons
  await waitFor(() => {
    expect(screen.getByRole('button', { name: /Excluir/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Cancelar/i })).toBeInTheDocument();
  })
})