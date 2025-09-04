import { useEffect, useState } from "react";
import { btcToFiat } from "../lib/currency";
import { useUI } from "../store/ui";
export default function WalletValue({ amountBtc }: { amountBtc: number }) {
  const { currency } = useUI();
  const [value, setValue] = useState<string>("—");
  useEffect(() => {
    let cancel = false;
    (async () => {
      try {
        const { fiatValue } = await btcToFiat(amountBtc, currency);
        if (!cancel) setValue(new Intl.NumberFormat("pt-BR", { style: "currency", currency }).format(fiatValue));
      } catch { if (!cancel) setValue("erro"); }
    })();
    return () => { cancel = true; };
  }, [amountBtc, currency]);
  return <span title={`Valor aproximado em ${currency}`}>{value}</span>;
}
