import { useUI } from "../store/ui";
export default function CurrencySelect() {
  const { currency, setCurrency } = useUI();
  return (
    <select
      value={currency}
      onChange={(e) => setCurrency(e.target.value as any)}
      className="px-3 py-2 border rounded"
      title="Moeda de conversão"
    >
      <option value="BRL">BRL</option>
      <option value="USD">USD</option>
      <option value="EUR">EUR</option>
    </select>
  );
}
