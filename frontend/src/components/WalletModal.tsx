import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUI } from "../store/ui";
import { fiatToBtc, btcToFiat } from "../lib/currency";
import { upsertWallet, updateUser } from "../hooks/useUsers";
import { v4 as uuid } from "uuid";
import type { User } from "../types";
import { getAllUsers } from "../lib/api";

const schema = z.object({
  userId: z.number().optional(),
  label: z.string().min(1, "Informe um rótulo"),
  fiat: z.enum(["BRL","USD","EUR"]),
  mode: z.enum(["purchaseValue","amountBtc"]),
  purchaseValue: z.number().nonnegative().optional(),
  amountBtc: z.number().nonnegative().optional(),
});
type Form = z.infer<typeof schema>;

export default function WalletModal() {
  const { walletModal, closeWalletModal } = useUI();
  const [users, setUsers] = useState<User[]>([]);
  const hasUser = !!walletModal.user;

  useEffect(()=>{
    if (!hasUser) {
      getAllUsers<User[]>().then(setUsers).catch(console.error);
    }
  }, [hasUser]);

  if (!walletModal.open) return null;

  const u: User | undefined = walletModal.user;
  const w = walletModal.wallet;

  const { register, watch, handleSubmit, setValue, formState: { errors } } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: {
      userId: u?.id,
      label: w?.label ?? "",
      fiat: (w?.fiat ?? "BRL") as "BRL"|"USD"|"EUR",
      mode: "purchaseValue",
      purchaseValue: w?.purchaseValue ?? 0,
      amountBtc: w?.amount ?? 0,
    }
  });

  async function onSubmit(values: Form) {
    const fiat = values.fiat;
    let amount = values.amountBtc ?? 0;
    let purchaseValue = values.purchaseValue ?? 0;

    if (values.mode === "purchaseValue") {
      const { amountBtc } = await fiatToBtc(purchaseValue, fiat);
      amount = amountBtc;
    } else {
      const { fiatValue } = await btcToFiat(amount, fiat);
      purchaseValue = fiatValue;
    }

    const selectedUser = u ?? users.find(x => x.id === values.userId);
    if (!selectedUser) return;

    const newWallet = {
      id: w?.id ?? uuid(),
      label: watch("label"),
      asset: "BTC" as const,
      amount,
      fiat,
      purchaseValue
    };

    const updated = upsertWallet(selectedUser, newWallet);
    await updateUser(updated);
    closeWalletModal();
    window.dispatchEvent(new Event("data-changed"));
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl p-4 w-full max-w-lg">
        <h2 className="text-xl font-semibold mb-3">{w? "Editar carteira":"Nova carteira"}</h2>
        <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
          {!hasUser && (
            <div>
              <label className="block text-sm mb-1">Usuário</label>
              <select className="input w-full" {...register("userId", { valueAsNumber: true })}>
                <option value="">Selecione um usuário</option>
                {users.map(u => <option key={u.id} value={u.id}>{u.nome} {u.sobrenome} — {u.email}</option>)}
              </select>
            </div>
          )}
          <div>
            <label className="block text-sm mb-1">Rótulo</label>
            <input className="input w-full" {...register("label")} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm mb-1">Moeda destino</label>
              <select className="input w-full" {...register("fiat")}>
                <option value="BRL">BRL</option><option value="USD">USD</option><option value="EUR">EUR</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Modo de entrada</label>
              <select className="input w-full" {...register("mode")}>
                <option value="purchaseValue">Informar valor (fiat)</option>
                <option value="amountBtc">Informar quantidade (BTC)</option>
              </select>
            </div>
          </div>
          {watch("mode")==="purchaseValue" ? (
            <div>
              <label className="block text-sm mb-1">Valor pago ({watch("fiat")})</label>
              <input type="number" step="0.01" className="input w-full" {...register("purchaseValue", { valueAsNumber: true })} />
            </div>
          ) : (
            <div>
              <label className="block text-sm mb-1">Quantidade BTC</label>
              <input type="number" step="0.00000001" className="input w-full" {...register("amountBtc", { valueAsNumber: true })} />
            </div>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" className="btn-outline" onClick={closeWalletModal}>Cancelar</button>
            <button type="submit" className="btn-primary">Salvar</button>
          </div>
        </form>
      </div>
    </div>
  );
}
