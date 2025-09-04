import { useCallback, useEffect, useState } from "react";
import { apiWithTotal, api } from "../lib/api";
import { qp } from "../lib/jsonServer";
import type { Paginated, User, Wallet } from "../types";

export function useUsers(params: { page: number; limit: number; filters?: { nome?: string; sobrenome?: string; email?: string }; version?: number }) {
  const [state, setState] = useState<Paginated<User>>({ data: [], total: 0, page: 1, limit: 10 });

  const fetchUsers = useCallback(async () => {
    const f = params.filters ?? {};
    const query = qp({ _page: params.page, _limit: params.limit, nome_like: f.nome, sobrenome_like: f.sobrenome, email_like: f.email });
    const { data, total } = await apiWithTotal<User[]>(`/users${query}`);
    setState({ data, total, page: params.page, limit: params.limit });
  }, [params.page, params.limit, params.filters?.nome, params.filters?.sobrenome, params.filters?.email]);

  useEffect(() => { fetchUsers().catch(console.error); }, [fetchUsers, params.version]);

  return { ...state, refetch: fetchUsers };
}

export async function updateUser(u: User) {
  return api<User>(`/users/${u.id}`, { method: "PUT", body: JSON.stringify(u) });
}

export async function deleteUser(id: number) {
  await api<void>(`/users/${id}`, { method: "DELETE" });
}

export function upsertWallet(u: User, w: Wallet): User {
  const current = u.wallets ?? [];
  const idx = current.findIndex(x => x.id === w.id);
  if (idx >= 0) { const wallets = [...current]; wallets[idx] = w; return { ...u, wallets }; }
  return { ...u, wallets: [...current, w] };
}

export function removeWallet(u: User, walletId: string): User {
  const current = u.wallets ?? [];
  return { ...u, wallets: current.filter(w => w.id !== walletId) };
}
