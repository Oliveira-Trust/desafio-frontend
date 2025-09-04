import { useUI } from "../store/ui";
import type { User } from "../types";
export default function TopActions(){
  const { openWalletModal } = useUI();
  return (
    <div className="flex items-center justify-end my-4">
      <button className="btn-primary" onClick={()=>openWalletModal(undefined)}>
        Adicionar Carteira
      </button>
    </div>
  );
}
