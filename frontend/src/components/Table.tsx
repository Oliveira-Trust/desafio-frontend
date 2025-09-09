import type { User } from "../types";
import { EditIcon, TrashIcon } from "./Icons";
import { formatBTC } from "../lib/currency";
import { openWalletModal, openDeleteModal } from "../lib/bus";
import { useUI } from "../store/ui";
import { api } from "../lib/api";

function totalBtc(u: User){
  const extra = (u.wallets ?? []).reduce((s,w)=>s + (w.asset==="BTC" ? w.amount : 0), 0);
  return u.valor_carteira + extra;
}

export default function Table({ users, onChanged, total, footerRight }: { users: User[]; onChanged: () => void; total: number; footerRight?: React.ReactNode }) {
  const filters = useUI(s=>s.filters);
  return (
    <div className="card">
      <div className="flex items-center justify-between p-4">
        <h3 className="text-base font-semibold">Carteiras</h3>
        <button className="btn-outline-primary" onClick={()=>exportCsvAll(filters)}>Exportar CSV</button>
      </div>

      <div className="overflow-x-auto px-4">
        <table className="table">
          <thead className="bg-white table-head">
            <tr>
              <th className="th">Nome</th>
              <th className="th">Sobrenome</th>
              <th className="th">Email</th>
              <th className="th text-right">Bitcoin</th>
              <th className="th text-right"> </th>
            </tr>
          </thead>

          <tbody className="divide-y">
            <tr className="h-0">
              <td colSpan={5} className="p-0">
                <div className="border-t-2 border-slate-200 w-full" />
              </td>
            </tr>

            {users.map((u,idx)=>(
              <tr key={u.id} className={`${idx%2===1 ? "zebra" : ""} ${idx===0 ? "border-t-0" : ""}`}>
                <td className="td">{u.nome}</td>
                <td className="td">{u.sobrenome}</td>
                <td className="td">{u.email}</td>
                <td className="td text-right">{formatBTC(totalBtc(u))}</td>
                <td className="td">
                  <div className="flex items-center gap-2 justify-end">
                    <button
                      className="icon-btn"
                      title="Editar"
                      onClick={()=>openWalletModal(u, { id: "__base__", label: "Saldo base", asset: "BTC", amount: u.valor_carteira, fiat: "BRL" })}
                    >
                      <EditIcon/>
                    </button>
                    <button
                      className="icon-btn"
                      title="Excluir"
                      onClick={()=>openDeleteModal(u.id, `${u.nome} ${u.sobrenome}`)}
                    >
                      <TrashIcon/>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {users.length===0 && (<tr><td className="td text-center text-text-muted py-6" colSpan={5}>Nenhum resultado</td></tr>)}
          </tbody>
        </table>
      </div>

      {/* rodapé já existente */}
      <div className="px-4">
        <div className="border-t-2 border-slate-200"></div>
        <div className="pt-8">
          <div className="border-t border-slate-200"></div>
        </div>
      </div>
      <div className="px-4 pb-4 pt-4 flex items-center justify-between text-slate-500 text-sm">
        <div>{total} registro(s)</div>
        <div className="flex items-center gap-2">{footerRight}</div>
      </div>
    </div>
  );
}

async function exportCsvAll(filters: { nome?:string; sobrenome?:string; email?:string }) {
  const list = await api<User[]>('/users');
  const norm = (s?:string)=> (s??'').toString().trim().toLowerCase();
  const fn = norm(filters?.nome);
  const fs = norm(filters?.sobrenome);
  const fe = norm(filters?.email);
  const filtered = (Array.isArray(list) ? list : []).filter(u =>
    (!fn || (u.nome && u.nome.toLowerCase().includes(fn))) &&
    (!fs || (u.sobrenome && u.sobrenome.toLowerCase().includes(fs))) &&
    (!fe || (u.email && u.email.toLowerCase().includes(fe)))
  ).sort((a:any,b:any)=>{
    const tb = Date.parse(b?.data_abertura ?? '') || 0;
    const ta = Date.parse(a?.data_abertura ?? '') || 0;
    if (tb !== ta) return tb - ta; // ordena por mais recente
    return Number(b?.id ?? 0) - Number(a?.id ?? 0);
  });

  const header = ["Nome","Sobrenome","Email","Bitcoin"];
  const rows = filtered.map(u=>[u.nome,u.sobrenome,u.email, totalBtc(u).toString()]);
  const csv = [header, ...rows].map(r=>r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "carteiras.csv"; a.click();
  URL.revokeObjectURL(url);
}
