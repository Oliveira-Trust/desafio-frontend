import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUI } from "../store/ui";
import { updateUser } from "../hooks/useUsers";
import type { User } from "../types";

const schema = z.object({
  nome: z.string().min(1),
  sobrenome: z.string().min(1),
  email: z.string().email(),
  valor_carteira: z.number().nonnegative(),
});
type Form = z.infer<typeof schema>;

export default function UserModal() {
  const { userModal, closeUserModal } = useUI();
  if (!userModal.open || !userModal.user) return null;
  const u: User = userModal.user;

  const { register, handleSubmit } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: {
      nome: u.nome,
      sobrenome: u.sobrenome,
      email: u.email,
      valor_carteira: u.valor_carteira
    }
  });

  async function onSubmit(values: Form) {
    await updateUser({ ...u, ...values });
    closeUserModal();
    window.dispatchEvent(new Event("data-changed"));
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl p-4 w-full max-w-lg">
        <h2 className="text-xl font-semibold mb-3">Editar usuário</h2>
        <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm mb-1">Nome</label>
              <input className="input w-full" {...register("nome")} />
            </div>
            <div>
              <label className="block text-sm mb-1">Sobrenome</label>
              <input className="input w-full" {...register("sobrenome")} />
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input className="input w-full" {...register("email")} />
          </div>
          <div>
            <label className="block text-sm mb-1">Bitcoin (BTC)</label>
            <input type="number" step="0.00000001" className="input w-full" {...register("valor_carteira", { valueAsNumber: true })} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" className="btn-outline" onClick={closeUserModal}>Cancelar</button>
            <button type="submit" className="btn-primary">Salvar</button>
          </div>
        </form>
      </div>
    </div>
  );
}
