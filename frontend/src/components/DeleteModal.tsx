import { useEffect, useState } from "react";
import { DELETE_EVENT, type DeleteOpenDetail } from "../lib/bus";
import { deleteUser } from "../hooks/useUsers";
import { TrashIcon } from "./Icons";

export default function DeleteModal(){
  const [open, setOpen] = useState(false);
  const [userId, setUserId] = useState<number|undefined>(undefined);
  const [userName, setUserName] = useState<string|undefined>(undefined);

  useEffect(()=>{
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<DeleteOpenDetail>).detail;
      setUserId(detail.userId);
      setUserName(detail.userName);
      setOpen(true);
    };
    window.addEventListener('open-delete-modal', handler as any);
    return ()=> window.removeEventListener('open-delete-modal', handler as any);
  },[]);

  async function onConfirm(){
    if (!userId) return;
    try {
      await deleteUser(userId);
      setOpen(false);
      window.dispatchEvent(new Event("data-changed"));
    } catch (e) {
      console.error(e);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg w-full max-w-lg text-center p-8">
        <div className="mx-auto mb-4 w-20 h-20 rounded-full border-4 border-rose-500 flex items-center justify-center">
          <TrashIcon className="text-rose-600" />
        </div>
        <h2 className="text-2xl font-semibold mb-2">Excluir Carteira</h2>
        <p className="text-gray-600">Tem certeza que deseja excluir essa Carteira{userName ? ` de ${userName}` : ""}?</p>
        <p className="text-gray-600 mb-6">Esta ação não poderá ser desfeita.</p>
        <button className="btn-danger w-full mb-3" onClick={onConfirm}>Excluir</button>
        <button className="btn-link" onClick={()=>setOpen(false)}>Cancelar</button>
      </div>
    </div>
  );
}
