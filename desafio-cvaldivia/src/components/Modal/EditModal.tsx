import useForm from "../../hooks/useForm";
import Input from "./Input";
import React from 'react';
import Button from "../Button";

const EditModal = () => {
  const nome = useForm('nome');
  const sobrenome = useForm('sobrenome');
  const email = useForm('email');
  const valor_compra = useForm('valor_compra');

  function handleSubmit(event) {
    console.log(event);
  }

  console.log(nome);

  return (
      <div className="modal">
        <h3 className="H3Bold text-left">Editar carteira</h3>

        <form onSubmit={handleSubmit} className="mt-8">
          <Input id="nome" placeholder="" label="Nome" type="text" value={nome.value} onChange={nome.onChange} error={nome.error} onBlur={() => {}} />

          <Input id="sobrenome" placeholder="" label="Sobrenome" type="text" value={sobrenome.value} onChange={sobrenome.onChange} error={sobrenome.error} onBlur={() => {}} />
          
          <Input id="email" placeholder="" label="E-mail" type="email" value={email.value} onChange={email.onChange} error={email.error} onBlur={() => {}} />

          <div className="flex justify-start items-center">
            <Input id="valor_compra" placeholder="" label="Valor de Compra" type="valor_compra" value={valor_compra.value} onChange={valor_compra.onChange} error={valor_compra.error} classname="grow-2" onBlur={() => {}} />
            <p className="currency-exchange">BTC 0.12345</p>
          </div>
        </form>

        <div className="flex items-center justify-end mt-8">
          <Button size="base" text="Cancelar" color="azul" background="branco" onClick={() => {}} border={false} />
          <Button size="base" text="Adicionar" color="branco" background="azul" onClick={() => {}} border={false} />
        </div>

      </div>
  )
}

export default EditModal;