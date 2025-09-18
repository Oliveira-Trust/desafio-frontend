import Button from '../Button';
import { ReactComponent as Delete } from '../../assets/delete.svg';
import { EditModalProps } from '../../types/modal';
import { UsersService } from '../../services/users';


const DeleteModal = ({ isOpen, setActiveModal, selectedUser }: EditModalProps) => {

  async function handleDelete() {
    
    await UsersService.deleteUser(selectedUser.id);
    setActiveModal(null);
  
  }

  return (
    <div className={`modal ${isOpen ? "" : "hidden"}`}>
      <Delete className="modal-icon" />
      <h3 className="H3Bold">Excluir carteira</h3>
      <p className="modal-p">Tem certeza que deseja excluir essa Carteira?</p>
      <p className="modal-p">Esta ação não poderá ser desfeita.</p>
      <Button size="large" color="branco" background="vermelho" text="Excluir" border={false} onClick={handleDelete} type="submit" />
      <Button size="large" color="azul" background="branco" text="Cancelar" border={false} onClick={() => setActiveModal(null)} type="button" />
    </div>
  );
}

export default DeleteModal;