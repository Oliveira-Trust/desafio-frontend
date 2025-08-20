import Button from '../Button';
import { ReactComponent as Delete } from '../../assets/delete.svg';

const DeleteModal = () => {
  return (
      <div className="modal">
        <Delete className="modal-icon" />
        <h3 className="H3Bold">Excluir carteira</h3>
        <p className="modal-p">Tem certeza que deseja excluir essa Carteira?</p>
        <p className="modal-p">Esta ação não poderá ser desfeita.</p>
        <Button size="large" color="branco"background="vermelho" text="Excluir" border={false} onClick={() => {}} />
        <Button size="large" color="azul" background="branco" text="Cancelar" border={false} onClick={() => {}}  />
      </div>
  )
}

export default DeleteModal;