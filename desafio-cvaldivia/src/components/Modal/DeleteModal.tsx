import Button from '../Button';
import { ReactComponent as Bin } from '../../assets/bin.svg';

const DeleteModal = () => {
  return (
      <div className="modal">
        <Bin className="modal-icon" />
        <h3 className="H3Bold">Excluir carteira</h3>
        <p className="">Tem certeza que deseja excluir essa Carteira?</p>
        <p className="">Esta ação não poderá ser defeita.</p>
        <Button size="large" color="white" background="vermelho" text="Excluir" border={false} onClick={() => {}} />
        <Button size="large" color="azul" background="white" text="Cancelar" border={false} onClick={() => {}} />
      </div>
  )
}

export default DeleteModal;