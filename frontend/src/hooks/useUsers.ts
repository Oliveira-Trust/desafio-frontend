import { useCallback, useEffect, useState } from "react";
import { api } from "../lib/api";
import type { Paginated, User, Wallet } from "../types";

/** Hook que carrega, filtra e pagina usuários */
export function useUsers(params: { page:number; limit:number; filters: { nome?:string; sobrenome?:string; email?:string }; version?:number }){
  const { page, limit, filters, version } = params;
  const [all, setAll] = useState<User[]>([]);
  const [state, setState] = useState<Paginated<User>>({ data:[], total:0, page, limit });

  const norm = (s?:string) => (s ?? "").toString().trim().toLowerCase();

  const apply = useCallback(() => {
    const arr = all.slice();
    arr.sort((a:any,b:any)=>{
      const tb = Date.parse(b?.data_abertura ?? '') || 0;
      const ta = Date.parse(a?.data_abertura ?? '') || 0;
      if (tb !== ta) return tb - ta;
      return Number(b?.id ?? 0) - Number(a?.id ?? 0);
    });
    const fn = norm(filters?.nome);
    const fs = norm(filters?.sobrenome);
    const fe = norm(filters?.email);
    const filtered = arr.filter(u =>
      (!fn || (u.nome && u.nome.toLowerCase().includes(fn))) &&
      (!fs || (u.sobrenome && u.sobrenome.toLowerCase().includes(fs))) &&
      (!fe || (u.email && u.email.toLowerCase().includes(fe)))
    );
    const total = filtered.length;
    const start = Math.max(0, (page - 1) * limit);
    const data = filtered.slice(start, start + limit);
    setState({ data, total, page, limit });
  }, [all, page, limit, filters?.nome, filters?.sobrenome, filters?.email]);

  const refetch = useCallback(async () => {
    const list = await api<User[]>(`/users`);
    setAll(Array.isArray(list) ? list : []);
  }, []);

  useEffect(() => { refetch(); }, [version]);
  useEffect(() => { apply(); }, [all, page, limit, filters?.nome, filters?.sobrenome, filters?.email]);

  return { ...state, refetch };
}

/** Cria um usuário */
export async function createUser(u: Partial<User> & { nome:string; sobrenome:string; email:string; valor_carteira:number; }){
  return api<User>(`/users`, { method:"POST", body: JSON.stringify(u) });
}

/** Atualiza um usuário com fallback PATCH -> PUT */
export async function updateUser(u: User){
  try {
    return await api<User>(`/users/${u.id}`, { method:"PATCH", body: JSON.stringify(u) });
  } catch (e) {
    const full: User = {
      id: u.id,
      nome: u.nome,
      sobrenome: u.sobrenome,
      email: u.email,
      valor_carteira: u.valor_carteira ?? 0,
      data_abertura: u.data_abertura ?? new Date().toISOString(),
      wallets: Array.isArray(u.wallets) ? u.wallets : [],
    };
    return api<User>(`/users/${u.id}`, { method:"PUT", body: JSON.stringify(full) });
  }
}

/** Exclui um usuário */
export async function deleteUser(id:number){
  return api<void>(`/users/${id}`, { method:"DELETE" });
}

/** Upsert de carteira */
export function upsertWallet(u:User, w:Wallet): User {
  const list = Array.isArray(u.wallets) ? [...u.wallets] : [];
  const idx = list.findIndex(x => x.id === w.id);
  if (idx >= 0) list[idx] = { ...list[idx], ...w };
  else list.push(w);
  return { ...u, wallets: list };
}

/** Remove carteira */
export function removeWallet(u:User, walletId:string): User {
  const list = Array.isArray(u.wallets) ? u.wallets : [];
  return { ...u, wallets: list.filter(w => w.id !== walletId) };
}
