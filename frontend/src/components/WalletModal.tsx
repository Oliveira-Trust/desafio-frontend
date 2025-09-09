import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { fiatToBtc, formatBTC, getBtcPrice } from "../lib/currency";
import { upsertWallet, updateUser, createUser } from "../hooks/useUsers";
import { v4 as uuid } from "uuid";
import type { User, Wallet } from "../types";
import { getAllUsers } from "../lib/api";
import { WALLET_EVENT } from '../lib/bus';
import CurrencyBRLInput from './CurrencyBRLInput';
import FloatingInput from './FloatingInput';

const schema = z.object({
  userId: z.number().optional(),
  nome: z.string().min(1, "Informe o nome"),
  sobrenome: z.string().min(1, "Informe o sobrenome"),
  email: z.string().email("E-mail inválido"),
  amountBtc: z.number().nonnegative().optional(),
});
type Form = z.infer<typeof schema>;

export default function WalletModal() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<User | undefined>(undefined);
  const [wallet, setWallet] = useState<Wallet | undefined>(undefined);
  const [purchaseValue, setPurchaseValue] = useState<number>(0);
  const [liveBtc, setLiveBtc] = useState<number>(0);

  useEffect(()=>{
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as { user?:User; wallet?:Wallet };
      setUser(detail?.user);
      setWallet(detail?.wallet);
      setPurchaseValue(0);
      setOpen(true);
    };
    window.addEventListener(WALLET_EVENT, handler as any);
    return () => window.removeEventListener(WALLET_EVENT, handler as any);
  }, []);

  const w = wallet;
  const isBase = wallet?.id === "__base__";

  const { register, watch, handleSubmit, reset } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: {
      userId: user?.id,
      nome: user?.nome ?? "",
      sobrenome: user?.sobrenome ?? "",
      email: user?.email ?? "",
      amountBtc: wallet?.amount ?? (user?.valor_carteira ?? 0),
    }
  });

  useEffect(()=>{
    reset({
      userId: user?.id,
      nome: user?.nome ?? "",
      sobrenome: user?.sobrenome ?? "",
      email: user?.email ?? "",
      amountBtc: wallet?.amount ?? (user?.valor_carteira ?? 0)
    });
  }, [user, wallet, reset]);

  useEffect(() => {
    const amount = (wallet?.amount ?? user?.valor_carteira ?? 0);
    if (!open) return;
    (async () => {
      try {
        const price = await getBtcPrice("BRL");
        setPurchaseValue(amount * price);
        setLiveBtc(amount);
      } catch {
        setPurchaseValue(0);
        setLiveBtc(amount);
      }
    })();
  }, [open, user, w]);

  const debounce = useRef<number | null>(null);
  useEffect(()=>{
    if (!open) return;
    if (debounce.current) window.clearTimeout(debounce.current);
    debounce.current = window.setTimeout(async () => {
      try {
        if (purchaseValue > 0) {
          const { amountBtc } = await fiatToBtc(purchaseValue, "BRL");
          setLiveBtc(amountBtc);
        } else {
          setLiveBtc(0);
        }
      } catch { setLiveBtc(0); }
    }, 250);
    return () => { if (debounce.current) window.clearTimeout(debounce.current); }
  }, [purchaseValue, open]);

  
async function onSubmit(values: Form) {
  const isBase = wallet?.id === "__base__";

  // quantidade final em BTC a ser persistida
  let amount = watch('amountBtc') ?? 0;
  if (purchaseValue > 0) amount = liveBtc;

  try {
    if (!user) {
      // criar
      await createUser({
        nome: values.nome,
        sobrenome: values.sobrenome,
        email: values.email,
        valor_carteira: amount,
        data_abertura: new Date().toISOString(),
      } as any);
      window.dispatchEvent(new Event("user-created"));
      window.dispatchEvent(new Event("users-refetch"));
    } else {
      // editar
      const base: User = {
        ...user,
        nome: values.nome,
        sobrenome: values.sobrenome,
        email: values.email,
      };

      if (isBase) {
        base.valor_carteira = amount;
        await updateUser(base);
      } else {
        const newWallet = {
          id: wallet?.id ?? Math.random().toString(36).slice(2),
          label: wallet?.label ?? "Carteira",
          asset: "BTC",
          amount,
          fiat: "BRL",
          purchaseValue,
        };
        const merged = upsertWallet(base, newWallet as any);
        await updateUser(merged);
      }
      window.dispatchEvent(new Event("data-changed"));
      window.dispatchEvent(new Event("users-refetch"));
    }
  } catch (err) {
    console.error("Erro ao salvar:", err);
  } finally {
    setOpen(false);
    setUser(undefined);
    setWallet(undefined);
  }
}

if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-3xl">
        <div className="px-8 py-6 border-b">
          <h2 className="text-2xl font-semibold">{!user ? "Adicionar Carteira" : "Editar Carteira"}</h2>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="px-8 py-6 space-y-4">
          <div className="grid grid-cols-1 gap-3">
            <FloatingInput label="Nome" placeholder="Nome" {...register('nome')} />
            <FloatingInput label="Sobrenome" placeholder="Sobrenome" {...register('sobrenome')} />
            <FloatingInput label="E-mail" placeholder="E-mail" {...register('email')} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] md:items-center gap-6">
            <div>
              <CurrencyBRLInput value={purchaseValue} onValueChange={setPurchaseValue} label="Valor de compra" />
            </div>
            <div className="text-xl font-semibold text-center md:text-left">BTC { formatBTC(liveBtc) }</div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" className="btn-outline" onClick={()=>setOpen(false)}>Cancelar</button>
            <button type="submit" className="btn-primary">{!user ? "Adicionar" : "Salvar"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}