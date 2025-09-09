import { openWalletModal } from '../lib/bus';
export default function TopActions(){
  return (
    <div className='flex items-center justify-end my-4'>
      <button className='btn-primary' onClick={()=>openWalletModal(undefined)}>Adicionar Carteira</button>
    </div>
  );
}
