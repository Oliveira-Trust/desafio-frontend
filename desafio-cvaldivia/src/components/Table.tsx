import Button from "./Button";
import React from 'react';
import { userInterface } from "../types/user";
import { ReactComponent as Pencil } from '../assets/pencil.svg';
import { ReactComponent as Bin } from '../assets/bin.svg';
import TableProps from "../types/table";

// import { UsersService } from "../services/users";

const Table = ({users, setActiveModal, setSelectedUser}: TableProps) => {
  

  function handleEdit(user: userInterface) {
    setActiveModal("edit");
    setSelectedUser(user);
  }

  function handleDelete(user: userInterface) {
    setActiveModal("delete");
    setSelectedUser(user);
  }

  if (!users) return <p>Loading...</p>

  return (

    <div className="board">

      <div className="flex items-center justify-between">
        <h3 className="H4Bold">Carteiras</h3>
        <Button size='base' background="branco" color="azul" text="Exportar CSV" border={true} onClick={() => {}} type="button" />
      </div>

      <table className="table">
        <thead className="theader">
          <tr>
            <th className="thead">Nome</th>
            <th className="thead">Sobrenome</th>  
            <th className="thead">Email</th>
            <th className="thead">Bitcoin</th>
            <th className="thead text-white">Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => {
            return (
               <tr className={Number.parseInt(user.id) % 2 == 0 ? 'bg-table' : 'bg-white'} key={user.id}>
                <td className="table-item p-2">{user.nome}</td>
                <td className="table-item">{user.sobrenome}</td>
                <td className="table-item">{user.email}</td>
                <td className="table-item">{user.valor_carteira}</td>
                <td className="table-item actions">
                  <Pencil onClick={() => handleEdit(user)} />
                  <Bin onClick={() => handleDelete(user)} />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      
      <div className="w-full h-0.5 my-8 bg-table"></div>

    </div>


  )
}

export default Table;