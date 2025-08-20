import useForm from "../../hooks/useForm";
import Input from "./Input";
import React from 'react';
import Button from "../Button";

const AddModal = () => {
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
          <Input id="nome" placeholder="Nome" label="Nome" type="text" value={nome.value} onChange={nome.onChange} error={nome.error} />

          <Input id="sobrenome" placeholder="Sobrenome" label="Sobrenome" type="text" value={sobrenome.value} onChange={sobrenome.onChange} error={sobrenome.error} />
          
          <Input id="email" placeholder="E-mail" label="E-mail" type="email" value={email.value} onChange={email.onChange} error={email.error} />

          <div className="flex justify-start items-center">
            <Input id="valor_compra" placeholder="Valor de Compra" label="Valor de Compra" type="valor_compra" value={valor_compra.value} onChange={valor_compra.onChange} error={valor_compra.error} classname="grow-2" />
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

export default AddModal;