import useForm from "../../hooks/useForm";
import Input from "./Input";
import React from 'react';
import Button from "../Button";
import { EditModalProps } from "../../types/modal";
import { UsersService } from "../../services/users";

const EditModal = ( { isOpen, setActiveModal, selectedUser }: EditModalProps) => {
  const nome = useForm('nome');
  const sobrenome = useForm('sobrenome');
  const email = useForm('email');
  const valor_compra = useForm('valor_compra');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    
    const client = { nome: nome.value, sobrenome: sobrenome.value, email: email.value, valor_carteira: valor_compra.value };
   
    if (selectedUser) {
       await UsersService.updateUser(selectedUser.id, client);
    }

    setActiveModal(null);
  }

  if (selectedUser === null) return ;

  return (
      <div className={`modal ${isOpen ? "" : "hidden"}`}>
        <h3 className="H3Bold text-left">Editar carteira</h3>

        <form onSubmit={handleSubmit} className="mt-8">
          <Input id="nome" placeholder="" label="Nome" type="text" value={selectedUser.nome} onChange={nome.onChange} error={nome.error} onBlur={() => {}} classname="input-padding" />

          <Input id="sobrenome" placeholder="" label="Sobrenome" type="text" value={selectedUser.sobrenome} onChange={sobrenome.onChange} error={sobrenome.error} onBlur={() => {}} classname="input-padding" />
          
          <Input id="email" placeholder="" label="E-mail" type="email" value={selectedUser.email} onChange={email.onChange} error={email.error} onBlur={() => {}} classname="input-padding" />

          <div className="flex justify-start items-center">
            <Input id="valor_compra" placeholder="" label="Valor de Compra" type="valor_compra" value={selectedUser.valor_carteira.toString()} onChange={valor_compra.onChange} error={valor_compra.error} classname="grow-2 input-padding" onBlur={() => {}} />
            <p className="currency-exchange">BTC 0.12345</p>
          </div>
        </form>

        <div className="flex items-center justify-end mt-8">
          <Button size="base" text="Cancelar" color="azul" background="branco" onClick={() => setActiveModal(null)} border={false} type="button" />
          <Button size="base" text="Atualizar" color="branco" background="azul" onClick={() => handleSubmit} border={false} type="submit" />
        </div>

      </div>
  )
}

export default EditModal;