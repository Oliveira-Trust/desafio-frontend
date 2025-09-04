import { useState } from "react";
export type FilterValues = { nome?: string; sobrenome?: string; email?: string }
export default function Filters({ onSearch }: { onSearch: (f: FilterValues) => void }) {
  const [nome, setNome] = useState(""); const [sobrenome, setSobrenome] = useState(""); const [email, setEmail] = useState("");
  return (
    <div className="card p-4">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] gap-3">
        <input className="input" placeholder="Nome" value={nome} onChange={e=>setNome(e.target.value)} />
        <input className="input" placeholder="Sobrenome" value={sobrenome} onChange={e=>setSobrenome(e.target.value)} />
        <div className="flex gap-2">
          <input className="input w-full" placeholder="E-mail" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div className="flex items-center">
          <button className="btn-outline w-full md:w-auto" onClick={()=>onSearch({ nome, sobrenome, email })}>Buscar</button>
        </div>
      </div>
    </div>
  );
}
