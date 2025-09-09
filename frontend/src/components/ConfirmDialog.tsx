import { useUI } from "../store/ui";
export default function ConfirmDialog() {
  const { confirm, closeConfirm } = useUI();
  if (!confirm.open) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-4 w-full max-w-md">
        <h3 className="text-lg font-semibold mb-2">
          {confirm.title ?? "Confirmar ação"}
        </h3>
        <p className="mb-4 text-sm text-gray-700">
          {confirm.text ?? "Você tem certeza?"}
        </p>
        <div className="flex justify-end gap-2">
          <button className="btn-outline" onClick={closeConfirm}>
            Cancelar
          </button>
          <button
            className="btn-primary bg-red-600 hover:opacity-95"
            onClick={() => {
              confirm.onConfirm?.();
              closeConfirm();
            }}
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}
