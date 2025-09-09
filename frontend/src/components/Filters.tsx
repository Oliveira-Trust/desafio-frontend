import { useState } from "react";
import FloatingInput from "./FloatingInput";
import { SearchIcon } from './Icons';
export type FilterValues = { nome?: string; sobrenome?: string; email?: string }
export default function Filters({ onSearch }: { onSearch: (f: FilterValues) => void }) {
  const [nome, setNome] = useState(""); const [sobrenome, setSobrenome] = useState(""); const [email, setEmail] = useState("");
  return (
    <div className="card p-4">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] gap-3" onKeyDown={(e)=>{ if(e.key==='Enter'){ onSearch({ nome, sobrenome, email }); } }}>
        <FloatingInput label="Nome" placeholder="Nome" value={nome} onChange={(e)=>setNome(e.target.value)} />
        <FloatingInput label="Sobrenome" placeholder="Sobrenome" value={sobrenome} onChange={(e)=>setSobrenome(e.target.value)} />
        <div className="flex gap-2"><FloatingInput className="w-full" label="E-mail" placeholder="E-mail" value={email} onChange={(e)=>setEmail(e.target.value)} /></div>
        <div className="flex items-center"><button className="btn-outline-primary w-full md:w-auto flex items-center gap-2" onClick={()=>onSearch({ nome, sobrenome, email })}><SearchIcon/> Buscar</button></div>
      </div>
    </div>
  );
}
