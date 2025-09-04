import type { User } from "../types";
import { useUI } from "../store/ui";
import { deleteUser } from "../hooks/useUsers";
import { EditIcon, TrashIcon } from "./Icons";
import { formatBTC } from "../lib/currency";

function totalBtc(u: User){
  const extra = (u.wallets ?? []).reduce((s,w)=>s + (w.asset==="BTC" ? w.amount : 0), 0);
  return u.valor_carteira + extra;
}

export default function Table({ users, onChanged }: { users: User[]; onChanged: () => void }) {
  const { openUserModal, askConfirm } = useUI();
  return (
    <div className="card">
      <div className="flex items-center justify-between p-4 border-b">
        <h3 className="text-base font-semibold">Carteiras</h3>
        <button className="btn-outline" onClick={()=>exportCsv(users)}>Exportar CSV</button>
      </div>
      <div className="overflow-x-auto">
        <table className="table">
          <thead className="bg-slate-50">
            <tr>
              <th className="th">Nome</th>
              <th className="th">Sobrenome</th>
              <th className="th">Email</th>
              <th className="th">Bitcoin</th>
              <th className="th text-right"> </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {users.map((u,idx)=>(
              <tr key={u.id} className={idx%2===1 ? "bg-slate-50/50":""}>
                <td className="td">{u.nome}</td>
                <td className="td">{u.sobrenome}</td>
                <td className="td">{u.email}</td>
                <td className="td">{formatBTC(totalBtc(u))}</td>
                <td className="td">
                  <div className="flex items-center gap-2 justify-end">
                    <button className="icon-btn" title="Editar" onClick={()=>openUserModal(u)}><EditIcon/></button>
                    <button className="icon-btn" title="Excluir" onClick={()=>{
                      askConfirm({
                        title:"Excluir usuário",
                        text:`Deseja excluir ${u.nome} ${u.sobrenome}?`,
                        onConfirm: async () => { await deleteUser(u.id); onChanged(); }
                      });
                    }}><TrashIcon/></button>
                  </div>
                </td>
              </tr>
            ))}
            {users.length===0 && (
              <tr><td className="td text-center text-text-muted py-6" colSpan={5}>Nenhum resultado</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t">
        {/* Pagination rendered outside by parent */}
      </div>
    </div>
  );
}

function exportCsv(users: User[]) {
  const header = ["Nome","Sobrenome","Email","Bitcoin"];
  const rows = users.map(u=>[u.nome,u.sobrenome,u.email, totalBtc(u).toString()]);
  const csv = [header, ...rows].map(r=>r.map(v => typeof v === "string" && v.includes(",") ? `"${v}"` : v).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "carteiras.csv"; a.click();
  URL.revokeObjectURL(url);
}
